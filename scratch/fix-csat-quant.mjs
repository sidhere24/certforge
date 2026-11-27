import fs from 'node:fs';
const path = 'incoming/upsc-csat-depth3.json';
const j = JSON.parse(fs.readFileSync(path, 'utf8'));
const quant = j.modules[0].lessons.find((l) => l.title.includes('Quantitative'));
quant.questions = [
  {
    prompt: 'A number increased by 25% becomes 100. The original number is:',
    options: ['70', '75', '80', '85'],
    correct: 2,
    difficulty: 2,
    explanation: '1.25 x = 100, so x = 100 / 1.25 = 80.',
    optionReasons: [
      'Incorrect: 70 is too low.',
      'Incorrect: 75 is too low.',
      'Correct: 100 divided by 1.25 equals 80.',
      'Incorrect: 85 is too high.'
    ]
  },
  {
    prompt: 'Rs 360 is divided in the ratio 4:5. The larger share is:',
    options: ['160', '180', '200', '220'],
    correct: 2,
    difficulty: 1,
    explanation: 'Total parts 9; each part 40; larger share 5 x 40 = 200.',
    optionReasons: [
      'Incorrect: 160 is 4 parts.',
      'Incorrect: 180 is not 5 parts.',
      'Correct: 5 times 40 equals 200.',
      'Incorrect: 220 is too high.'
    ]
  },
  {
    prompt: 'A can finish a task in 10 days and B in 15 days. Together they take:',
    options: ['5 days', '6 days', '8 days', '12 days'],
    correct: 1,
    difficulty: 2,
    explanation: 'Combined rate = 1/10 + 1/15 = 1/6, so 6 days.',
    optionReasons: [
      'Incorrect: 5 is too fast.',
      'Correct: 1/6 per day means 6 days.',
      'Incorrect: 8 is too slow.',
      'Incorrect: 12 is too slow.'
    ]
  },
  {
    prompt: 'The average of five numbers is 50. If one number, 20, is removed, the average of the rest is:',
    options: ['55', '56', '57.5', '60'],
    correct: 2,
    difficulty: 2,
    explanation: 'Total = 250; remove 20 gives 230 over 4 = 57.5.',
    optionReasons: [
      'Incorrect: 55 is too low.',
      'Incorrect: 56 is too low.',
      'Correct: 230 divided by 4 equals 57.5.',
      'Incorrect: 60 is too high.'
    ]
  },
  {
    prompt: 'What is the LCM of 8 and 12?',
    options: ['4', '24', '48', '96'],
    correct: 1,
    difficulty: 1,
    explanation: 'LCM(8,12) = 24.',
    optionReasons: [
      'Incorrect: 4 is the HCF.',
      'Correct: LCM is 24.',
      'Incorrect: 48 is a multiple, not the least.',
      'Incorrect: 96 is too high.'
    ]
  },
  {
    prompt: 'A car covers 120 km in 2 hours. Its average speed is:',
    options: ['40 km/h', '50 km/h', '60 km/h', '80 km/h'],
    correct: 2,
    difficulty: 1,
    explanation: 'Speed = 120 / 2 = 60 km/h.',
    optionReasons: [
      'Incorrect: 40 is too low.',
      'Incorrect: 50 is too low.',
      'Correct: 120 divided by 2 equals 60 km/h.',
      'Incorrect: 80 is too high.'
    ]
  },
  {
    prompt: 'A shopkeeper marks an item at Rs 1,000 and gives a 20% discount. The selling price is:',
    options: ['760', '780', '800', '820'],
    correct: 2,
    difficulty: 2,
    explanation: '1,000 x 0.80 = 800.',
    optionReasons: [
      'Incorrect: 760 is a 24% discount.',
      'Incorrect: 780 is a 22% discount.',
      'Correct: 1,000 times 0.80 equals 800.',
      'Incorrect: 820 is too high.'
    ]
  },
  {
    prompt: 'Two fair dice are rolled. The probability that the sum is 7 is:',
    options: ['1/12', '1/9', '1/6', '1/4'],
    correct: 2,
    difficulty: 3,
    explanation: 'Six of the 36 outcomes sum to 7, so the probability is 6/36 = 1/6.',
    optionReasons: [
      'Incorrect: 1/12 is too low.',
      'Incorrect: 1/9 is too low.',
      'Correct: 6 of 36 outcomes give 1/6.',
      'Incorrect: 1/4 is too high.'
    ]
  }
];
fs.writeFileSync(path, JSON.stringify(j, null, 2) + '\n');
console.log('quant replaced; count', quant.questions.length);