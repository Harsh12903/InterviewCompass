import React, { useRef, useState } from 'react'
import '../styles/style.scss'
import {useInterview} from '../hooks/useInterview.js'
import { useNavigate } from 'react-router'
const Home = () => {
    const navigate=useNavigate()
    const {generateReport,loading,reports}=useInterview()
    const [jobDescription,setJobDescription]=useState('')
    const [selfDescription,setSelfDescription]=useState('')
    const resumeInputRef=useRef(null)
    const handleGenerateReport=async()=>{
        const resumeFile=resumeInputRef.current.files[0]
        const data=await generateReport({jobDescription, selfDescription, resumeFile})
        navigate(`/interview/${data._id}`)
    }
    if(loading){
        return (
            <main><h1>Generating Interview Report...</h1></main>
        )
    }
  return (
    <main className='home'>
        <div className="intro">
            <h1 className="title">Create your Custom <strong> Interview Plan</strong></h1>
            <p>Get ready for your next interview with our AI-powered tool</p>
        </div>

        <div className="interview-input-group">

        <div className="left">
            <label htmlFor="jobDescription">Job Description</label>
            <textarea onChange={(e) => setJobDescription(e.target.value)} name="jobDescription" id="jobDescription" placeholder='Enter Job Description here'></textarea>
        </div>
        <div className="right">
            <div className="input-group">
                <p>Upload Resume</p>
                <label className='file-label' htmlFor="resume">Upload Resume</label>
                <input hidden type="file" name='resume' id='resume' accept='.pdf' ref={resumeInputRef} />
            </div>
            <div className="input-group">
                <label htmlFor="selfDescription">Self Description</label>
                <textarea onChange={(e) => setSelfDescription(e.target.value)} name="selfDescription" id="selfDescription" placeholder='Describe Yourself'></textarea>
            </div>
            <div className="additionalinfo">
                <p>Use your resume and self-description together for the best results.</p>
            </div>
            <button onClick={handleGenerateReport} className='button primary-button'>Generate Interview Report</button>
        </div>
        </div>
    
        {reports.length>0 &&(
            <section className="recent-reports">
                <h2>Recent Reports</h2>
                <ul className="reports-list">
                    {reports.map((report) => (
                        <li type='square' key={report._id} className="report-item" onClick={() => navigate(`/interview/${report._id}`)}>
                            <h3>{report.title}</h3>
                            <p>{report.description}</p>
                            <p className='match-score'>{report.matchScore}% Match</p>
                        </li>
                    ))}
                </ul>
            </section>
        )}
        
    </main>
  )
}
    

export default Home
