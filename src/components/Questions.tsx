import React, { useState, useEffect } from "react";
import Options from "./Options";

interface QuestionType {
  id: number;
  question: string;
  options: string[];
  answer: string;
}

interface QuestionProps {
  q: QuestionType;
  userAnswers: string[];
  setUserAnswers: React.Dispatch<React.SetStateAction<string[]>>;
  index: number;
  showResult: boolean;
  totalQuestions: number;
}

const Question = ({
  q,
  userAnswers,
  setUserAnswers,
  index,
  showResult,
  totalQuestions
}: QuestionProps) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  useEffect(() => {
    setSelectedOption(userAnswers[index] || null);
  }, [userAnswers, index]);

  const handleSelect = (option: string) => {
    if (showResult) return;

    setSelectedOption(option);
    const updatedAnswers = [...userAnswers];
    updatedAnswers[index] = option;
    setUserAnswers(updatedAnswers);
  };

  return (
    <div className="question">
      <p className="progress">
        Question {index + 1} of {totalQuestions}
      </p>

      <h3>{q.question}</h3>

      <Options
        options={q.options}
        selectedOption={selectedOption}
        handleSelect={handleSelect}
        answer={q.answer}
        showResult={showResult}
      />
    </div>
  );
};

export default Question;