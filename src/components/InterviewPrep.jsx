import { useState } from "react";
import { FaMicrophone, FaRandom } from "react-icons/fa";

const questions = [
  "Tell me about yourself.",
  "Explain React hooks.",
  "What is the difference between props and state?",
  "What is the difference between == and === in JavaScript?",
  "How do you make a website responsive?",
  "Why should we hire you?",
];

function InterviewPrep() {
  const [question, setQuestion] = useState(questions[0]);

  const generateQuestion = () => {
    const randomIndex = Math.floor(Math.random() * questions.length);
    setQuestion(questions[randomIndex]);
  };

  return (
    <section className="interview-prep">
      <div className="section-heading">
        <h2><FaMicrophone /> Interview Prep</h2>
        <p>Practice common frontend interview questions.</p>
      </div>

      <div className="interview-box">
        <h3>{question}</h3>

        <button onClick={generateQuestion}>
          <FaRandom /> New Question
        </button>
      </div>
    </section>
  );
}

export default InterviewPrep;