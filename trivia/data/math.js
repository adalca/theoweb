(function () {
  "use strict";

  // Each riddle pairs its counting facts with the numbers to add or subtract, in order.
  const riddles = {
    easy: [
      [
        "How many wheels are on a bicycle? Add the number of legs on a dog.",
        [2, 4],
        "A bicycle has 2 wheels. A dog has 4 legs."
      ],
      [
        "Count the sides of a triangle, then add the number of wings on a bird.",
        [3, 2],
        "A triangle has 3 sides. A bird has 2 wings."
      ],
      [
        "Start with the number of legs on an insect. Subtract the number of human feet.",
        [6, -2],
        "An insect has 6 legs. A person has 2 feet."
      ],
      [
        "Add the number of sides on a square to the number of wheels on a tricycle.",
        [4, 3],
        "A square has 4 sides. A tricycle has 3 wheels."
      ],
      [
        "A spider has some legs to count! Subtract the number of legs on a cat.",
        [8, -4],
        "A spider has 8 legs. A cat has 4 legs."
      ],
      [
        "How many days are in a week? Add the number of noses on a human face.",
        [7, 1],
        "A week has 7 days. A human face has 1 nose."
      ],
      [
        "Count the fingers on one hand, including the thumb. Add the sides of a triangle.",
        [5, 3],
        "One hand has 5 fingers, including the thumb. A triangle has 3 sides."
      ],
      [
        "Begin with the number of arms on an octopus. Take away the number of wings on a bird.",
        [8, -2],
        "An octopus has 8 arms. A bird has 2 wings."
      ],
      [
        "Add the number of human ears to the number of wheels on a bicycle.",
        [2, 2],
        "A person has 2 ears. A bicycle has 2 wheels."
      ],
      [
        "Think of the sides on a stop sign. Subtract the number of days in a week.",
        [8, -7],
        "A stop sign has 8 sides. A week has 7 days."
      ],
      [
        "Count the toes on both human feet. Take away the number of legs on an insect.",
        [10, -6],
        "Both feet have 10 toes altogether. An insect has 6 legs."
      ],
      [
        "What is the number of legs on a horse plus the number of legs on a cat?",
        [4, 4],
        "A horse has 4 legs. A cat has 4 legs."
      ],
      [
        "Start with the number of wheels on a tricycle. Subtract the wheels on a bicycle.",
        [3, -2],
        "A tricycle has 3 wheels. A bicycle has 2 wheels."
      ],
      [
        "Add the number of legs on an insect to the number of sides on a square.",
        [6, 4],
        "An insect has 6 legs. A square has 4 sides."
      ],
      [
        "How many legs does a dog have? Subtract the number of sides on a square.",
        [4, -4],
        "A dog has 4 legs. A square has 4 sides."
      ],
      [
        "Count the sides of a rectangle. Add the number of toes on one human foot.",
        [4, 5],
        "A rectangle has 4 sides. One foot has 5 toes."
      ],
      [
        "Begin with the number of days in a week. Take away the sides of a triangle.",
        [7, -3],
        "A week has 7 days. A triangle has 3 sides."
      ],
      [
        "What is the number of arms on an octopus plus the number of human eyes?",
        [8, 2],
        "An octopus has 8 arms. A person has 2 eyes."
      ]
    ],
    standard: [
      [
        "Count the sides of a square. Add a bird's wings. Subtract the number of human eyes.",
        [4, 2, -2],
        "A square has 4 sides. A bird has 2 wings. A person has 2 eyes."
      ],
      [
        "Start with the fingers on one hand, including the thumb. Add an insect's legs. " +
          "Subtract the sides of a stop sign.",
        [5, 6, -8],
        "One hand has 5 fingers, including the thumb. An insect has 6 legs. " +
          "A stop sign has 8 sides."
      ],
      [
        "How many days are in a week? Add a tricycle's wheels, then subtract the number " +
          "of human feet.",
        [7, 3, -2],
        "A week has 7 days. A tricycle has 3 wheels. A person has 2 feet."
      ],
      [
        "Begin with an octopus's arms. Subtract a dog's legs, then add a triangle's sides.",
        [8, -4, 3],
        "An octopus has 8 arms. A dog has 4 legs. A triangle has 3 sides."
      ],
      [
        "Add a bicycle's wheels to a cat's legs. Then subtract a triangle's sides.",
        [2, 4, -3],
        "A bicycle has 2 wheels. A cat has 4 legs. A triangle has 3 sides."
      ],
      [
        "Picture a spider. Count its legs, add a bird's wings, then subtract a square's sides.",
        [8, 2, -4],
        "A spider has 8 legs. A bird has 2 wings. A square has 4 sides."
      ],
      [
        "Count a triangle's sides and add a tricycle's wheels. Now add a bicycle's wheels.",
        [3, 3, 2],
        "A triangle has 3 sides. A tricycle has 3 wheels. A bicycle has 2 wheels."
      ],
      [
        "What is a dog's number of legs plus a cat's number of legs, minus a bird's wings?",
        [4, 4, -2],
        "A dog has 4 legs. A cat has 4 legs. A bird has 2 wings."
      ],
      [
        "Begin with the days in a week. Take away a square's sides, then add a person's nose.",
        [7, -4, 1],
        "A week has 7 days. A square has 4 sides. A person has 1 nose."
      ],
      [
        "Add an insect's legs to a bicycle's wheels. Take away the sides of a stop sign.",
        [6, 2, -8],
        "An insect has 6 legs. A bicycle has 2 wheels. A stop sign has 8 sides."
      ],
      [
        "Count the toes on both human feet. Subtract a triangle's sides, then a bird's wings.",
        [10, -3, -2],
        "Both feet have 10 toes. A triangle has 3 sides. A bird has 2 wings."
      ],
      [
        "Start with the sides on a stop sign. Subtract a tricycle's wheels. " +
          "Add the toes on one human foot.",
        [8, -3, 5],
        "A stop sign has 8 sides. A tricycle has 3 wheels. One foot has 5 toes."
      ],
      [
        "How many fingers are on one hand, including the thumb? Add a square's sides. " +
          "Subtract a dog's legs.",
        [5, 4, -4],
        "One hand has 5 fingers, including the thumb. A square has 4 sides. A dog has 4 legs."
      ],
      [
        "Combine a bird's wings and a triangle's sides. Then add the toes on one human foot.",
        [2, 3, 5],
        "A bird has 2 wings. A triangle has 3 sides. One foot has 5 toes."
      ],
      [
        "Count a cat's legs. Add the days in a week. Subtract a spider's legs.",
        [4, 7, -8],
        "A cat has 4 legs. A week has 7 days. A spider has 8 legs."
      ],
      [
        "Begin with an insect's legs. Subtract a dog's legs, then add a tricycle's wheels.",
        [6, -4, 3],
        "An insect has 6 legs. A dog has 4 legs. A tricycle has 3 wheels."
      ],
      [
        "Think of a square's sides. Add a spider's legs. Take away the days in a week.",
        [4, 8, -7],
        "A square has 4 sides. A spider has 8 legs. A week has 7 days."
      ],
      [
        "Start with the toes on one human foot. Add a dog's legs, then a bicycle's wheels.",
        [5, 4, 2],
        "One foot has 5 toes. A dog has 4 legs. A bicycle has 2 wheels."
      ],
      [
        "How many arms does an octopus have? Add a tricycle's wheels. Subtract a cat's legs.",
        [8, 3, -4],
        "An octopus has 8 arms. A tricycle has 3 wheels. A cat has 4 legs."
      ],
      [
        "Count the days in a week. Add a triangle's sides. Subtract the toes on one human foot.",
        [7, 3, -5],
        "A week has 7 days. A triangle has 3 sides. One foot has 5 toes."
      ],
      [
        "Add a horse's legs to an insect's legs. Then subtract a tricycle's wheels.",
        [4, 6, -3],
        "A horse has 4 legs. An insect has 6 legs. A tricycle has 3 wheels."
      ],
      [
        "Begin with a spider's legs. Take away an insect's legs. Add a square's sides.",
        [8, -6, 4],
        "A spider has 8 legs. An insect has 6 legs. A square has 4 sides."
      ],
      [
        "Combine a tricycle's wheels and the days in a week. Then subtract a bird's wings.",
        [3, 7, -2],
        "A tricycle has 3 wheels. A week has 7 days. A bird has 2 wings."
      ],
      [
        "Count the fingers on both hands, including thumbs. Subtract a spider's legs. " +
          "Add a triangle's sides.",
        [10, -8, 3],
        "Both hands have 10 fingers, including thumbs. A spider has 8 legs. " +
          "A triangle has 3 sides."
      ],
      [
        "Start with a rectangle's sides. Add the toes on one human foot. " +
          "Subtract a bicycle's wheels.",
        [4, 5, -2],
        "A rectangle has 4 sides. One foot has 5 toes. A bicycle has 2 wheels."
      ],
      [
        "What is an insect's number of legs plus a bird's wings, minus a triangle's sides?",
        [6, 2, -3],
        "An insect has 6 legs. A bird has 2 wings. A triangle has 3 sides."
      ],
      [
        "Begin with the sides on a stop sign. Subtract a cat's legs, then a bicycle's wheels.",
        [8, -4, -2],
        "A stop sign has 8 sides. A cat has 4 legs. A bicycle has 2 wheels."
      ],
      [
        "Add a triangle's sides to a dog's legs. Then add the number of noses on a human face.",
        [3, 4, 1],
        "A triangle has 3 sides. A dog has 4 legs. A human face has 1 nose."
      ],
      [
        "Count the days in a week. Subtract a bird's wings, then add an insect's legs.",
        [7, -2, 6],
        "A week has 7 days. A bird has 2 wings. An insect has 6 legs."
      ],
      [
        "Imagine an octopus. Count its arms, add a square's sides, then subtract " +
          "the toes on one human foot.",
        [8, 4, -5],
        "An octopus has 8 arms. A square has 4 sides. One foot has 5 toes."
      ],
      [
        "How many wheels are on a bicycle? Add a spider's legs. Subtract an insect's legs.",
        [2, 8, -6],
        "A bicycle has 2 wheels. A spider has 8 legs. An insect has 6 legs."
      ],
      [
        "Count the toes on one human foot. Subtract a triangle's sides. " +
          "Add the days in a week.",
        [5, -3, 7],
        "One foot has 5 toes. A triangle has 3 sides. A week has 7 days."
      ],
      [
        "Add a rectangle's sides to a tricycle's wheels. Subtract a triangle's sides.",
        [4, 3, -3],
        "A rectangle has 4 sides. A tricycle has 3 wheels. A triangle has 3 sides."
      ],
      [
        "Start with the fingers on both hands, including thumbs. Subtract a cat's legs, " +
          "then a dog's legs.",
        [10, -4, -4],
        "Both hands have 10 fingers, including thumbs. A cat has 4 legs. A dog has 4 legs."
      ],
      [
        "Think of an insect's legs. Add the toes on one human foot. " +
          "Take away a tricycle's wheels.",
        [6, 5, -3],
        "An insect has 6 legs. One foot has 5 toes. A tricycle has 3 wheels."
      ],
      [
        "Begin with the sides on a stop sign. Subtract a bird's wings. " +
          "Add the number of human eyes.",
        [8, -2, 2],
        "A stop sign has 8 sides. A bird has 2 wings. A person has 2 eyes."
      ]
    ],
    challenge: [
      [
        "Count a spider's legs. Add an insect's legs. Subtract a bicycle's wheels.",
        [8, 6, -2],
        "A spider has 8 legs. An insect has 6 legs. A bicycle has 2 wheels."
      ],
      [
        "Start with the toes on both human feet. Add an octopus's arms. " +
          "Subtract a triangle's sides.",
        [10, 8, -3],
        "Both feet have 10 toes. An octopus has 8 arms. A triangle has 3 sides."
      ],
      [
        "Add the days in a week to the sides on a stop sign. Then subtract a dog's legs.",
        [7, 8, -4],
        "A week has 7 days. A stop sign has 8 sides. A dog has 4 legs."
      ],
      [
        "How many fingers are on both hands, including thumbs? Add an insect's legs. " +
          "Subtract a tricycle's wheels.",
        [10, 6, -3],
        "Both hands have 10 fingers, including thumbs. An insect has 6 legs. " +
          "A tricycle has 3 wheels."
      ],
      [
        "Combine an octopus's arms and a spider's legs. Then add a square's sides.",
        [8, 8, 4],
        "An octopus has 8 arms. A spider has 8 legs. A square has 4 sides."
      ],
      [
        "Count the toes on both human feet. Add the days in a week. " +
          "Take away the number of noses on a human face.",
        [10, 7, -1],
        "Both feet have 10 toes. A week has 7 days. A human face has 1 nose."
      ]
    ]
  };

  const raw = [];
  Object.entries(riddles).forEach(([difficulty, entries]) => {
    entries.forEach(([question, numbers, facts]) => {
      const answer = numbers.reduce((total, number) => total + number, 0);
      const equation = numbers.map((number, index) => {
        if (index === 0) return String(number);
        return number < 0 ? `− ${Math.abs(number)}` : `+ ${number}`;
      }).join(" ");
      const nearbyAnswers = [-1, 1, -2, 2, -3, 3, -4, 4].map((offset) => answer + offset);
      const distractors = nearbyAnswers.filter((number) => number >= 0 && number <= 20);
      raw.push({
        question,
        answer: String(answer),
        distractors: distractors.map(String),
        difficulty,
        explanation: `${facts} ${equation} = ${answer}.`,
        sourceLabel: "Theo's Webhouse original number riddles",
        sourceUrl: "data/math.js"
      });
    });
  });

  window.TRIVIA_BUILDER.addTopic("math", 60, raw);
}());
