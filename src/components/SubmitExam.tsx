import React from "react";

interface QuestionType {
  question: string;
  answer: string;
}

interface SubmitExamProps {
  questions: QuestionType[];
  userAnswers: string[];
  showResult: boolean;
  setShowResult: React.Dispatch<React.SetStateAction<boolean>>;
  score: number | null;
  setScore: React.Dispatch<React.SetStateAction<number | null>>;
  setUserAnswers: React.Dispatch<React.SetStateAction<string[]>>; 
}

const SubmitExam = ({
  questions,
  userAnswers,
  showResult,
  setShowResult,
  score,
  setScore,
  setUserAnswers
}: SubmitExamProps) => {

  const handleSubmit = () => {
    if (
      userAnswers.length < questions.length ||
      userAnswers.includes(undefined)
    ) {
      alert("Please answer all questions before submitting.");
      return;
    }

    let calculatedScore = 0;

    questions.forEach((q, index) => {
      if (userAnswers[index] === q.answer) {
        calculatedScore++;
      }
    });

    setScore(calculatedScore);
    setShowResult(true);
  };

  const handleReset = () => {
    setUserAnswers([]);   
    setScore(null);
    setShowResult(false);
  };

  return (
    <div>
      <button
        onClick={handleSubmit}
        disabled={showResult}
        className="submit-btn"
      >
        Submit 
      </button>

      {score !== null && (
        <div className="score-box">
          <h2>
             Your Score: {score} / {questions.length}
          </h2>

          <button onClick={handleReset} className="reset-btn">
            Try Again
          </button>
        </div>
      )}
    </div>
  );
};

export default SubmitExam;