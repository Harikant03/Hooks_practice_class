import React, { useState } from "react";

export default function Faqs() {
  const [openQuestions, setOpenQuestions] = useState(null);

  const faqs = [
    {
      id: 1,
      question: "What is your name?",
      answer: "My name is Harikant Yadav.",
    },
    {
      id: 2,
      question: "What is React?",
      answer: "React is a JavaScript library for building UIs.",
    },
    {
      id: 3,
      question: "What is useState?",
      answer: "useState is a React hook to manage state.",
    },
  ];

  const toggleFaq = (id) => {
    setOpenQuestions(openQuestions === id ? null : id);
  };

  return (
    <div>
      <h2>FAQ QUESTIONS</h2>
      {faqs.map((faq) => (
        <div key={faq.id} style={{ marginBottom: "10px" }}>
          <h3
            onClick={() => toggleFaq(faq.id)}
            style={{ cursor: "pointer" }}
          >
            {faq.question}
          </h3>

          {openQuestions === faq.id && (
            <p style={{ marginBottom: "15px", color: "#887373ff" }}>
              {faq.answer}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
