"use client";

import { useState } from "react";

type Question = {
  id: number;
  question: string;
  options: string[];
  answer: string;
};

const questions: Question[] = [
  {
    id: 1,
    question: "What is phishing?",
    options: [
      "A way to catch fish",
      "A cyberattack to steal personal info",
      "A firewall technique",
      "A password manager",
    ],
    answer: "A cyberattack to steal personal info",
  },
  {
    id: 2,
    question: "Which of the following is a strong password?",
    options: ["123456", "password", "P@ssw0rd!2025", "abcdef"],
    answer: "P@ssw0rd!2025",
  },
  {
    id: 3,
    question: "What does HTTPS stand for?",
    options: [
      "HyperText Transfer Protocol Secure",
      "Hyperlink Text Protocol Service",
      "High Transfer Protocol System",
      "HyperText Transmission Private System",
    ],
    answer: "HyperText Transfer Protocol Secure",
  },
];

export default function Page() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (option: string) => {
    if (option === questions[current].answer) {
      setScore(score + 1);
    }

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      setShowResult(true);
    }
  };

  const restartGame = () => {
    setCurrent(0);
    setScore(0);
    setShowResult(false);
  };

  return (
    <main className="p-6 max-w-xl mx-auto text-center">
      <h1 className="text-3xl font-bold mb-6 text-blue-600">
        Cybersecurity Awareness Quiz
      </h1>

      {!showResult ? (
        <div className="bg-white p-6 rounded-xl shadow space-y-4">
          <h2 className="text-xl font-semibold">
            Question {current + 1} of {questions.length}
          </h2>
          <p className="text-gray-700 mb-4">{questions[current].question}</p>
          <div className="grid gap-3">
            {questions[current].options.map((opt) => (
              <button
                key={opt}
                onClick={() => handleAnswer(opt)}
                className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-white p-6 rounded-xl shadow space-y-4">
          <h2 className="text-2xl font-bold text-green-600">Quiz Completed!</h2>
          <p className="text-gray-700 text-lg">
            Your Score: {score} / {questions.length}
          </p>
          <button
            onClick={restartGame}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            Restart Quiz
          </button>
        </div>
      )}
    </main>
  );
}
