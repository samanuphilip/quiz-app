import React, { useState } from "react";
import questions from "./data/questions";
import Question from "./components/Questions";
import SubmitExam from "./components/SubmitExam";
import "./index.css";

const Quiz = () => {
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState<number | null>(null);

  return (
    <div className="app-container">
      <div className="app-header">
        <h1> Quiz App</h1>
      </div>

      {questions.map((q, index) => (
        <Question
          key={q.id}
          q={q}
          index={index}
          userAnswers={userAnswers}
          setUserAnswers={setUserAnswers}
          showResult={showResult}
          totalQuestions={questions.length}
        />
      ))}

      <SubmitExam
        questions={questions}
        userAnswers={userAnswers}
        showResult={showResult}
        setShowResult={setShowResult}
        setScore={setScore}
        score={score}
        setUserAnswers={setUserAnswers}
      />
    </div>
  );
};

export default Quiz;
