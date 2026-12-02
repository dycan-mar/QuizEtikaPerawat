function normalizeText(text = '') {
  return String(text)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function matchesConceptGroup(normalizedInput, group) {
  if (!normalizedInput) return false;
  return group.keywords.some((kw) => normalizedInput.includes(normalizeText(kw)));
}

function evaluateConceptCriteria(text, criteria) {
  const norm = normalizeText(text);
  const wordCount = norm ? norm.split(' ').length : 0;

  // Guard against ultra-short keyword stuffing
  if (wordCount < 3) {
    return {
      earned: 0,
      met: false,
      missingConcepts: criteria.conceptGroups.map((g) => g.label),
    };
  }

  const totalGroups = criteria.conceptGroups.length;
  const matchedGroups = criteria.conceptGroups.filter((g) => matchesConceptGroup(norm, g));
  const missingConcepts = criteria.conceptGroups
    .filter((g) => !matchesConceptGroup(norm, g))
    .map((g) => g.label);

  const ratio = totalGroups > 0 ? matchedGroups.length / totalGroups : 0;
  const earned = Math.round(criteria.maxPoints * ratio);

  return {
    earned,
    met: matchedGroups.length === totalGroups,
    missingConcepts,
  };
}

export function evaluateAnswer(question, payload) {
  // 1. OBJECTIVE QUESTIONS (1-10)
  if (!question.isAnalysis) {
    let isCorrect = false;
    let partialHint = '';

    switch (question.mechanic) {
      case 'secret_word': {
        const norm = normalizeText(payload.text);
        isCorrect = question.acceptedAnswers.some((ans) => normalizeText(ans) === norm);
        if (!isCorrect && norm.length > 0) {
          partialHint = 'Coba periksa kembali kata kunci yang berarti menjaga rahasia data pribadi pasien.';
        }
        break;
      }
      case 'arrange_letters': {
        const norm = normalizeText(payload.word);
        isCorrect = question.acceptedAnswers.includes(norm);
        if (!isCorrect) {
          partialHint = 'Susun semua huruf J-U-J-U-R menjadi sifat menyampaikan fakta apa adanya.';
        }
        break;
      }
      case 'find_violation':
      case 'who_has_right':
      case 'ethical_principle':
      case 'multiple_choice':
      case 'identify_principle_reason': {
        isCorrect = payload.selectedId === question.correctOptionId;
        break;
      }
      case 'find_mistake': {
        const selected = [...(payload.selectedIds || [])].sort();
        const expected = [...question.correctOptionIds].sort();
        isCorrect =
          selected.length === expected.length &&
          selected.every((val, idx) => val === expected[idx]);
        const correctCount = selected.filter((id) => expected.includes(id)).length;
        if (!isCorrect && correctCount > 0) {
          partialHint = `Kamu sudah menemukan ${correctCount} dari 2 kesalahan yang tepat. Periksa kembali ketepatan fakta dan waktu pencatatan.`;
        }
        break;
      }
      case 'matching': {
        const map = payload.matches || {};
        const correctCount = question.pairs.filter((p) => map[p.id] === p.correctRightId).length;
        isCorrect = correctCount === question.pairs.length;
        if (!isCorrect && correctCount > 0) {
          partialHint = `${correctCount} dari ${question.pairs.length} pasangan sudah tepat. Periksa kembali perbedaan Nonmaleficence dan Beneficence.`;
        }
        break;
      }
      case 'structured_action': {
        const rSel = [...(payload.reasonIds || [])].sort();
        const rExp = [...question.correctReasonIds].sort();
        const aSel = [...(payload.actionIds || [])].sort();
        const aExp = [...question.correctActionIds].sort();
        const rOk = rSel.length === rExp.length && rSel.every((v, i) => v === rExp[i]);
        const aOk = aSel.length === aExp.length && aSel.every((v, i) => v === aExp[i]);
        isCorrect = rOk && aOk;
        if (!isCorrect && (rOk || aOk)) {
          partialHint = rOk
            ? 'Alasan sudah tepat, lengkapi 3 langkah tindakan yang seharusnya dilakukan perawat.'
            : 'Langkah tindakan sudah tepat, periksa kembali 2 alasan utama mengapa diam tidak dibenarkan.';
        }
        break;
      }
      default:
        isCorrect = false;
    }

    if (isCorrect) {
      return {
        status: 'correct',
        score: question.points,
        maxScore: question.points,
        breakdown: [],
        missingHints: [],
        summaryMessage: 'Tepat sekali! Keputusan dan pemahaman etikmu akurat.',
      };
    }

    return {
      status: partialHint ? 'partial' : 'wrong',
      score: 0,
      maxScore: question.points,
      breakdown: [],
      missingHints: partialHint ? [partialHint] : [],
      summaryMessage: partialHint
        ? 'Hampir tepat! Masih ada bagian yang perlu diperbaiki.'
        : 'Jawaban belum tepat. Pelajari prinsip etik terkait lalu coba kembali.',
    };
  }

  // 2. ANALYSIS & RUBRIC-BASED QUESTIONS (11-20)
  const breakdown = [];
  let totalScore = 0;

  if (
    question.mechanic === 'priority_analysis' ||
    question.mechanic === 'decision_with_analysis'
  ) {
    question.rubricCriteria.forEach((crit) => {
      if (crit.type === 'selection') {
        const ok = payload.selectedId === question.correctSelectionId;
        const earned = ok ? crit.maxPoints : 0;
        totalScore += earned;
        breakdown.push({
          label: crit.label,
          earned,
          max: crit.maxPoints,
          met: ok,
          missingConcepts: ok ? [] : ['Pilihan keputusan utama belum tepat.'],
        });
      } else {
        const res = evaluateConceptCriteria(payload.text, crit);
        totalScore += res.earned;
        breakdown.push({
          label: crit.label,
          earned: res.earned,
          max: crit.maxPoints,
          met: res.met,
          missingConcepts: res.missingConcepts,
        });
      }
    });
  } else if (question.mechanic === 'case_analysis') {
    question.rubricCriteria.forEach((crit) => {
      const res = evaluateConceptCriteria(payload.text, crit);
      totalScore += res.earned;
      breakdown.push({
        label: crit.label,
        earned: res.earned,
        max: crit.maxPoints,
        met: res.met,
        missingConcepts: res.missingConcepts,
      });
    });
  } else if (question.mechanic === 'three_step_analysis') {
    const stepsText = payload.steps || ['', '', ''];
    question.rubricCriteria.forEach((crit, idx) => {
      // Evaluate each step primarily against its slot, or combined if player wrote across boxes
      const combinedFallback = stepsText.join(' ');
      const primary = evaluateConceptCriteria(stepsText[idx] || '', crit);
      const fallback = evaluateConceptCriteria(combinedFallback, crit);
      const best = primary.earned >= fallback.earned ? primary : fallback;
      totalScore += best.earned;
      breakdown.push({
        label: crit.label,
        earned: best.earned,
        max: crit.maxPoints,
        met: best.met,
        missingConcepts: best.missingConcepts,
      });
    });
  } else if (question.mechanic === 'matching_with_rationale') {
    question.rubricCriteria.forEach((crit) => {
      if (crit.type === 'matching') {
        const map = payload.matches || {};
        const correctCount = question.pairs.filter((p) => map[p.id] === p.correctRightId).length;
        const earned = Math.round((correctCount / question.pairs.length) * crit.maxPoints);
        totalScore += earned;
        breakdown.push({
          label: crit.label,
          earned,
          max: crit.maxPoints,
          met: correctCount === question.pairs.length,
          missingConcepts:
            correctCount === question.pairs.length
              ? []
              : [`Baru ${correctCount} dari ${question.pairs.length} pasangan prinsip etik yang tepat.`],
        });
      } else {
        const res = evaluateConceptCriteria(payload.text, crit);
        totalScore += res.earned;
        breakdown.push({
          label: crit.label,
          earned: res.earned,
          max: crit.maxPoints,
          met: res.met,
          missingConcepts: res.missingConcepts,
        });
      }
    });
  } else if (
    question.mechanic === 'multi_prompt_analysis' ||
    question.mechanic === 'final_boss'
  ) {
    const answers = payload.subAnswers || {};
    question.subQuestions.forEach((sq) => {
      const res = evaluateConceptCriteria(answers[sq.id] || '', sq);
      totalScore += res.earned;
      breakdown.push({
        label: sq.label,
        earned: res.earned,
        max: sq.maxPoints,
        met: res.met,
        missingConcepts: res.missingConcepts,
      });
    });
  }

  const ratio = question.points > 0 ? totalScore / question.points : 0;
  const missingHints = breakdown.flatMap((b) => b.missingConcepts);

  if (ratio >= 0.75) {
    return {
      status: 'correct',
      score: totalScore,
      maxScore: question.points,
      breakdown,
      missingHints,
      summaryMessage:
        ratio === 1
          ? 'Analisis luar biasa! Seluruh aspek rubrik kunci jawaban terpenuhi sempurna.'
          : 'Analisis sangat baik! Kriteria utama etika dan argumentasi klinis telah terpenuhi.',
    };
  }

  if (ratio >= 0.35) {
    return {
      status: 'partial',
      score: totalScore,
      maxScore: question.points,
      breakdown,
      missingHints,
      summaryMessage:
        'Analisismu sudah mengarah dengan benar, namun masih ada poin penting yang belum lengkap.',
    };
  }

  return {
    status: 'wrong',
    score: totalScore,
    maxScore: question.points,
    breakdown,
    missingHints,
    summaryMessage:
      'Analisis masih terlalu singkat atau belum menyentuh prinsip dan tindakan etik inti.',
  };
}
