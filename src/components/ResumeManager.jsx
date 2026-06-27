import { FaFileUpload, FaDownload, FaFileAlt } from "react-icons/fa";

function ResumeManager() {
  return (
    <section className="resume-manager" id="resume">
      <div className="section-heading">
        <h2><FaFileAlt /> Resume Manager</h2>
        <p>Upload, manage and showcase your resume in one place.</p>
      </div>

      <div className="resume-box">
        <div className="upload-card">
          <FaFileUpload />
          <h3>Upload Resume</h3>
          <p>PDF, DOCX or updated portfolio resume</p>
          <input type="file" />
        </div>

        <div className="resume-preview">
          <h3>Current Resume</h3>
          <p>Raj Kumar - Frontend Developer Resume</p>
          <button>
            <FaDownload /> Download Resume
          </button>
        </div>
      </div>
    </section>
  );
}

export default ResumeManager;