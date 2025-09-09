import React, { useState, useEffect } from "react";

const allQuestions = [
  {
    questionText: "What is the capital of France?",
    answerOptions: [
      { answerText: "New York", isCorrect: false },
      { answerText: "London", isCorrect: false },
      { answerText: "Paris", isCorrect: true },
      { answerText: "Dublin", isCorrect: false },
    ],
  },
  {
    questionText: "Who is CEO of Tesla?",
    answerOptions: [
      { answerText: "Jeff Bezos", isCorrect: false },
      { answerText: "Elon Musk", isCorrect: true },
      { answerText: "Bill Gates", isCorrect: false },
      { answerText: "Tony Stark", isCorrect: false },
    ],
  },
  {
    questionText: "The iPhone was created by which company?",
    answerOptions: [
      { answerText: "Apple", isCorrect: true },
      { answerText: "Intel", isCorrect: false },
      { answerText: "Amazon", isCorrect: false },
      { answerText: "Microsoft", isCorrect: false },
    ],
  },
  {
    questionText: "How many Harry Potter books are there?",
    answerOptions: [
      { answerText: "1", isCorrect: false },
      { answerText: "4", isCorrect: false },
      { answerText: "6", isCorrect: false },
      { answerText: "7", isCorrect: true },
    ],
  },
  {
    questionText: "Which planet is known as the Red Planet?",
    answerOptions: [
      { answerText: "Earth", isCorrect: false },
      { answerText: "Mars", isCorrect: true },
      { answerText: "Jupiter", isCorrect: false },
      { answerText: "Saturn", isCorrect: false },
    ],
  },
  {
    questionText: "What is the largest ocean on Earth?",
    answerOptions: [
      { answerText: "Atlantic Ocean", isCorrect: false },
      { answerText: "Indian Ocean", isCorrect: false },
      { answerText: "Pacific Ocean", isCorrect: true },
      { answerText: "Arctic Ocean", isCorrect: false },
    ],
  },
  {
    questionText: "Who wrote 'Romeo and Juliet'?",
    answerOptions: [
      { answerText: "William Shakespeare", isCorrect: true },
      { answerText: "Charles Dickens", isCorrect: false },
      { answerText: "Mark Twain", isCorrect: false },
      { answerText: "Jane Austen", isCorrect: false },
    ],
  },
  {
    questionText: "What is the chemical symbol for Gold?",
    answerOptions: [
      { answerText: "Ag", isCorrect: false },
      { answerText: "Au", isCorrect: true },
      { answerText: "Gd", isCorrect: false },
      { answerText: "Go", isCorrect: false },
    ],
  },
  {
    questionText: "Which language is primarily spoken in Brazil?",
    answerOptions: [
      { answerText: "Spanish", isCorrect: false },
      { answerText: "Portuguese", isCorrect: true },
      { answerText: "French", isCorrect: false },
      { answerText: "English", isCorrect: false },
    ],
  },
  {
    questionText: "Which country won the FIFA World Cup in 2018?",
    answerOptions: [
      { answerText: "Brazil", isCorrect: false },
      { answerText: "Germany", isCorrect: false },
      { answerText: "France", isCorrect: true },
      { answerText: "Argentina", isCorrect: false },
    ],
  },
];

// Utility function to shuffle an array (Fisher-Yates)
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function QuizApp() {
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);

  // On mount or reset, shuffle and pick first 5 questions
  useEffect(() => {
    const shuffled = shuffleArray(allQuestions);
    const selected = shuffled.slice(0, 5); // Pick 5 random questions
    setQuestions(selected);
    setAnswers(Array(5).fill(null));
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
  }, []);

  const handleAnswerOptionClick = (isCorrect) => {
    const prevAnswer = answers[currentQuestion];
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = isCorrect;
    setAnswers(newAnswers);

    // Adjust score
    if (prevAnswer === null && isCorrect) {
      setScore(score + 1);
    } else if (prevAnswer === true && !isCorrect) {
      setScore(score - 1);
    } else if (prevAnswer === false && isCorrect) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowScore(true);
    }
  };

  const handleBackClick = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleReset = () => {
    const shuffled = shuffleArray(allQuestions);
    const selected = shuffled.slice(0, 5);
    setQuestions(selected);
    setAnswers(Array(5).fill(null));
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
  };

  const handleRestart = () => {
    handleReset();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        color: "#fff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: 600,
          backgroundColor: "rgba(0,0,0,0.6)",
          borderRadius: 10,
          padding: 30,
          boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
          width: "100%",
        }}
      >
        {showScore ? (
          <div style={{ textAlign: "center" }}>
            <h2>
              You scored {score} out of {questions.length}
            </h2>
            <button
              onClick={handleRestart}
              style={{
                padding: "10px 20px",
                fontSize: "16px",
                marginRight: 10,
                cursor: "pointer",
                borderRadius: 5,
                border: "none",
              }}
            >
              Restart Quiz
            </button>
            <button
              onClick={handleReset}
              style={{
                padding: "10px 20px",
                fontSize: "16px",
                cursor: "pointer",
                borderRadius: 5,
                border: "none",
              }}
            >
              Reset
            </button>
          </div>
        ) : (
          <>
            <div style={{ marginBottom: 20 }}>
              <h3>
                Question {currentQuestion + 1}/{questions.length}
              </h3>
              <p style={{ fontSize: 20 }}>{questions[currentQuestion]?.questionText}</p>
            </div>
            <div>
              {questions[currentQuestion]?.answerOptions.map((answerOption, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerOptionClick(answerOption.isCorrect)}
                  style={{
                    display: "block",
                    width: "100%",
                    margin: "10px 0",
                    padding: "12px",
                    fontSize: "18px",
                    backgroundColor:
                      answers[currentQuestion] === answerOption.isCorrect ? "#4caf50" : "#fff",
                    color: answers[currentQuestion] === answerOption.isCorrect ? "#fff" : "#000",
                    borderRadius: 5,
                    border: "none",
                    cursor: "pointer",
                    transition: "background-color 0.3s ease",
                  }}
                >
                  {answerOption.answerText}
                </button>
              ))}
            </div>
            <div style={{ marginTop: 20, display: "flex", justifyContent: "space-between" }}>
              <button
                onClick={handleBackClick}
                disabled={currentQuestion === 0}
                style={{
                  padding: "10px 20px",
                  fontSize: "16px",
                  cursor: currentQuestion === 0 ? "not-allowed" : "pointer",
                  borderRadius: 5,
                  border: "none",
                  backgroundColor: currentQuestion === 0 ? "#999" : "#333",
                  color: "#fff",
                }}
              >
                Back
              </button>
              <button
                onClick={handleReset}
                style={{
                  padding: "10px 20px",
                  fontSize: "16px",
                  cursor: "pointer",
                  borderRadius: 5,
                  border: "none",
                  backgroundColor: "#333",
                  color: "#fff",
                }}
              >
                Reset
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
