import React, { useRef, useState } from "react";
import "../styles/style.scss";
import { useInterview } from "../hooks/useInterview";
import { useNavigate } from "react-router";
import {
  FileText,
  Brain,
  Target,
  Route,
  UploadCloud,
  Sparkles,
} from "lucide-react";

const Home = () => {
  const navigate = useNavigate();

  const { generateReport, loading, reports } = useInterview();

  const [jobDescription, setJobDescription] = useState("");
  const [selfDescription, setSelfDescription] = useState("");

  const resumeInputRef = useRef(null);
  const [fileName, setFileName] = useState("");

  const handleGenerateReport = async () => {
    const resumeFile = resumeInputRef.current.files[0];

    const data = await generateReport({
      jobDescription,
      selfDescription,
      resumeFile,
    });

    navigate(`/interview/${data._id}`);
  };

  if (loading) {
    return (
      <main className="loading-page">
        <div className="loader-card">
          <Brain size={70} />

          <h1>Generating Interview Report</h1>

          <p>
            Analyzing your resume...
            <br />
            Comparing with the job description...
            <br />
            Creating personalized roadmap...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="home">

      {/* HERO */}

      <section className="hero">

        <span className="badge">
          <Sparkles size={16} />
          AI Powered
        </span>

        <h1>
          Ace Your Next <span>Interview</span>
        </h1>

        <p>
          Analyze your resume against any job description,
          identify skill gaps, generate interview questions,
          and receive a personalized preparation roadmap.
        </p>

      </section>

      {/* FEATURES */}

      <section className="features">

        <div className="feature-card">
          <FileText size={28} />
          <h3>Resume Analysis</h3>
          <p>AI extracts skills and experience.</p>
        </div>

        <div className="feature-card">
          <Target size={28} />
          <h3>Skill Gap</h3>
          <p>Know exactly what you're missing.</p>
        </div>

        <div className="feature-card">
          <Route size={28} />
          <h3>Roadmap</h3>
          <p>Personalized preparation plan.</p>
        </div>

        <div className="feature-card">
          <Brain size={28} />
          <h3>Interview Questions</h3>
          <p>Technical & behavioral questions.</p>
        </div>

      </section>

      {/* MAIN FORM */}

      <section className="interview-card">

        <div className="left">

          <label>Job Description</label>

          <textarea
            placeholder="Paste the complete job description..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
          />

        </div>

        <div className="right">

          <label>Resume</label>

          <label className="upload-box">

            <UploadCloud size={42} />

            {fileName ? (
              <>
                <h3>{fileName}</h3>
                <span>Uploaded Successfully</span>
              </>
            ) : (
              <>
                <h3>Click to Upload Resume</h3>
                <span>PDF files only</span>
              </>
            )}

            <input
              hidden
              type="file"
              accept=".pdf"
              ref={resumeInputRef}
              onChange={(e) =>
                setFileName(e.target.files[0]?.name || "")
              }
            />

          </label>

          <label>About You</label>

          <textarea
            placeholder="Tell us about your skills, projects, strengths and career goals..."
            value={selfDescription}
            onChange={(e) => setSelfDescription(e.target.value)}
          />

          <div className="tip">
            💡 The more detailed your self-description,
            the better your AI interview report.
          </div>

          <button
            onClick={handleGenerateReport}
            className="button primary-button"
          >
            ✨ Generate AI Report →
          </button>

        </div>

      </section>

      {/* REPORTS */}

      {reports.length > 0 && (
        <section className="recent-reports">

          <h2>Recent Reports</h2>

          <div className="report-grid">

            {reports.map((report) => (
              <div
                key={report._id}
                className="report-card"
                onClick={() =>
                  navigate(`/interview/${report._id}`)
                }
              >
                <FileText size={22} />

                <h3>{report.title}</h3>

                <p>{report.description}</p>

                <span>{report.matchScore}% Match</span>
              </div>
            ))}

          </div>

        </section>
      )}
    </main>
  );
};

export default Home;