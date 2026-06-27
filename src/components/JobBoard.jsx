import { useState } from "react";

const initialJobs = [
  {
    id: 1,
    role: "Frontend Developer",
    company: "Google",
    location: "Remote",
    salary: "₹12 LPA",
    status: "Applied",
  },
  {
    id: 2,
    role: "React Developer",
    company: "Microsoft",
    location: "Bangalore",
    salary: "₹10 LPA",
    status: "Interview",
  },
  {
    id: 3,
    role: "UI Developer",
    company: "Zomato",
    location: "Gurgaon",
    salary: "₹8 LPA",
    status: "Offer",
  },
  {
    id: 4,
    role: "Web Developer",
    company: "Amazon",
    location: "Hyderabad",
    salary: "₹9 LPA",
    status: "Rejected",
  },
];

const columns = ["Applied", "Interview", "Offer", "Rejected"];

function JobBoard() {
  const [jobs, setJobs] = useState(initialJobs);

  const moveJob = (id, newStatus) => {
    setJobs(
      jobs.map((job) =>
        job.id === id ? { ...job, status: newStatus } : job
      )
    );
  };

  return (
    <section className="job-board" id="jobs">
      <div className="section-heading">
        <h2>Job Application Board</h2>
        <p>Track applications from applied to offer stage.</p>
      </div>

      <div className="board-columns">
        {columns.map((column) => (
          <div className="board-column" key={column}>
            <h3>{column}</h3>

            {jobs
              .filter((job) => job.status === column)
              .map((job) => (
                <div className="job-card" key={job.id}>
                  <h4>{job.role}</h4>
                  <p>{job.company}</p>
                  <span>{job.location}</span>
                  <strong>{job.salary}</strong>

                  <select
                    value={job.status}
                    onChange={(e) => moveJob(job.id, e.target.value)}
                  >
                    {columns.map((status) => (
                      <option key={status}>{status}</option>
                    ))}
                  </select>
                </div>
              ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export default JobBoard;