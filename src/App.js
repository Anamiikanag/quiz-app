import React, { useState, useEffect } from "react";
import "./App.css"; 

const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Transfer Markup Language",
      "Hyper Transfer Markup Language",
      "Hyper Tool Markup Language",
    ],
    answer: 0,
  },
  {
    question: "Which tag is used for inserting a line break in HTML?",
    options: ["<break>", "<lb>", "<br>", "<line>"],
    answer: 2,
  },
  {
    question: "Inside which HTML element do we put JavaScript code?",
    options: ["<js>", "<javascript>", "<script>", "<code>"],
    answer: 2,
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Google", "Microsoft", "Netscape", "IBM"],
    answer: 2,
  },
  {
    question: "What is the correct syntax to declare a variable in JavaScript?",
    options: ["variable name;", "v name;", "var name;", "declare name;"],
    answer: 2,
  },
  {
    question: "Which HTML attribute is used to define inline styles?",
    options: ["style", "class", "font", "styles"],
    answer: 0,
  },
  {
    question: "How do you write a single-line comment in JavaScript?",
    options: ["<!-- comment -->", "// comment", "/* comment */", "# comment"],
    answer: 1,
  },
  {
    question: "Which symbol is used for strict equality in JavaScript?",
    options: ["=", "==", "===", "!="],
    answer: 2,
  },
  {
    question: "Which HTML tag is used to define a table row?",
    options: ["<td>", "<tr>", "<th>", "<table>"],
    answer: 1,
  },
  {
    question: "Which method is used to print something in the console in JS?",
    options: ["console.print()", "print()", "log.console()", "console.log()"],
    answer: 3,
  },
];

const Header = () => (
  <header className="header">
    <a href="/" className="logo">QuizApp</a>
    <nav>
      <a href="/profile" className="nav-link">Profile</a>
    </nav>
  </header>
);

const QuizApp = () => {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(30);

  // Timer countdown
  useEffect(() => {
    if (timer === 0) {
      handleSubmit();
      return;
    }
    const countdown = setInterval(() => setTimer((prev) => prev - 1), 1000);
    return () => clearInterval(countdown);
  }, [timer]);

  const handleOptionSelect = (index) => {
    setSelected(index);
  };

  const handleSubmit = () => {
    if (selected === questions[currentQ].answer) {
      setScore(score + 1);
    }
    setShowResult(true);
  };

  const handleNext = () => {
    setSelected(null);
    setShowResult(false);
    setTimer(30);
    setCurrentQ(currentQ + 1);
  };

  // Final score screen
  if (currentQ >= questions.length) {
    return (
      <div className="final-screen">
        <h1>Quiz Finished!</h1>
        <p>Your Score: {score} / {questions.length}</p>
      </div>
    );
  }

  return (
    <div className="container">
      <Header />
      <div className="quiz-card">
        <h2>
          Question {currentQ + 1} of {questions.length}
        </h2>
        <p className="question">{questions[currentQ].question}</p>
        <p className="timer">⏳ Time Left: {timer}s</p>

        <div className="options">
          {questions[currentQ].options.map((opt, index) => (
            <button
              key={index}
              onClick={() => handleOptionSelect(index)}
              className={`option-btn 
                ${showResult && index === questions[currentQ].answer ? "correct" : ""}
                ${showResult && index === selected && index !== questions[currentQ].answer ? "incorrect" : ""}
                ${!showResult && index === selected ? "selected" : ""}`}
            >
              {opt}
            </button>
          ))}
        </div>

        {!showResult ? (
          <button
            onClick={handleSubmit}
            disabled={selected === null}
            className="submit-btn"
          >
            Submit
          </button>
        ) : (
          <button onClick={handleNext} className="next-btn">
            Next Question
          </button>
        )}
      </div>
    </div>
  );
};

export default QuizApp;
