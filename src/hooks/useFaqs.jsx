import { useState } from "react";

const useFaqs = () => {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const [questionError, setQuestionError] = useState("");
  const [answerError, setAnswerError] = useState("");

  const handleQuestionChange = (e) => {
    const currentValue = e.target.value;

    if (currentValue?.length === 0) {
      setQuestionError("تکمیل گزینه سوال الزامی است");
    } else {
      setQuestionError("");
    }

    setQuestion(currentValue);
  };

  const handleAnswerChange = (e) => {
    const currentValue = e.target.value;

    if (currentValue?.length === 0) {
      setAnswerError("تکمیل گزینه جواب الزامی است");
    } else {
      setAnswerError("");
    }

    setAnswer(currentValue);
  };

  return {
    // values
    question,
    answer,

    // error messages
    questionError,
    answerError,

    // setters if needed elsewhere
    setQuestion,
    setAnswer,
    setQuestionError,
    setAnswerError,

    // handlers
    handleQuestionChange,
    handleAnswerChange,
  };
};

export default useFaqs;
