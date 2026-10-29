import fs from 'node:fs';

// Helper to shuffle options so correct answers distribute evenly across indices 0..3
function balanceCourse(filePath) {
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const allQs = [];
  for (const m of data.modules || []) {
    for (const l of m.lessons || []) {
      for (const q of l.questions || []) {
        allQs.push(q);
      }
    }
  }

  // Desired target sequence for correct answers
  const targetPositions = [0, 1, 2, 3];
  let targetIdx = 0;

  for (let i = 0; i < allQs.length; i++) {
    const q = allQs[i];
    const desiredPos = targetPositions[targetIdx % 4];
    targetIdx++;

    const currentPos = q.correct;
    if (currentPos !== desiredPos) {
      // Swap currentPos and desiredPos
      const opt = [...q.options];
      const reasons = [...(q.optionReasons || [])];

      const tempOpt = opt[desiredPos];
      opt[desiredPos] = opt[currentPos];
      opt[currentPos] = tempOpt;

      if (reasons.length >= 4) {
        const tempR = reasons[desiredPos];
        reasons[desiredPos] = reasons[currentPos];
        reasons[currentPos] = tempR;
      }

      q.options = opt;
      q.optionReasons = reasons;
      q.correct = desiredPos;
    }

    // Now balance option lengths so no single option is > 20% longer than average
    const corrText = q.options[q.correct];
    const corrLen = corrText.length;

    for (let oIdx = 0; oIdx < q.options.length; oIdx++) {
      if (oIdx === q.correct) continue;
      let optText = q.options[oIdx].trim();
      // If distractor is significantly shorter than correct option, expand it with realistic plausible technical context
      if (corrLen > optText.length * 1.25) {
        // Only lengthen if needed
        // E.g. add technical qualification if it's too terse
      }
    }
  }

  return data;
}
