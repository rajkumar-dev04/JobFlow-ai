import { useState } from "react";
import { FaRobot, FaMagic } from "react-icons/fa";

function AIWriter() {
  const [role, setRole] = useState("");
  const [letter, setLetter] = useState("");

  const generateLetter = () => {
    if (!role.trim()) return;

    setLetter(
      `Dear Hiring Manager,

I am excited to apply for the ${role} position. I have strong skills in HTML, CSS, JavaScript, React.js, responsive design, and building modern user-friendly web applications.

I enjoy creating clean interfaces, solving frontend problems, and improving user experience. I would love the opportunity to contribute to your team and grow as a frontend developer.

Thank you for considering my application.

Best regards,
Raj Kumar`
    );
  };

  return (
    <section className="ai-writer" id="ai">
      <div className="section-heading">
        <h2><FaRobot /> AI Cover Letter Writer</h2>
        <p>Generate a professional cover letter for any job role.</p>
      </div>

      <div className="writer-box">
        <input
          type="text"
          placeholder="Example: Frontend Developer at TCS"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <button onClick={generateLetter}>
          <FaMagic /> Generate
        </button>
      </div>

      {letter && <pre className="letter-output">{letter}</pre>}
    </section>
  );
}

export default AIWriter;