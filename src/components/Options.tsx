import React from "react";

interface Props {
  options: string[];
  handleSelect: (option: string) => void;
  selectedOption: string | null;
  answer: string;
  showResult: boolean;
}

const Options = ({
  options,
  handleSelect,
  selectedOption,
  answer,
  showResult
}: Props) => {
  return (
    <div>
      {options.map((option) => {
        let className = "option-btn";

        if (showResult) {
          if (option === answer) {
            className += " correct";
          } else if (option === selectedOption) {
            className += " wrong";
          }
        } else if (selectedOption === option) {
          className += " selected";
        }

        return (
          <button
            key={option}
            onClick={() => handleSelect(option)}
            className={className}
            disabled={showResult}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
};

export default Options;