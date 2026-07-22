const pdfParse=require('pdf-parse')
const {generateInterviewReport,generateResumepdf} = require('../services/ai.services')
const interviewReportModel = require('../models/interviewreport.model')
async function generateInterviewReportController(req,res){
 const resumeContent=await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText()
 const {selfDescription, jobDescription}=req.body
 const interviewReportByAi=await generateInterviewReport({
    resume:resumeContent.text,
    selfDescription,
    jobDescription
 })
 
 const interviewReport=await interviewReportModel.create({
    user:req.user.id,
    resume:resumeContent.text,
    selfDescription,
    jobDescription,
    ...interviewReportByAi
 })
 res.status(201).json({
    message:"Interview report generated successfully",
    interviewReport
 })
}
const generateInterviewReportByIdController=async(req,res)=>{
   const {interviewId}=req.params
   const interviewReport=await interviewReportModel.findOne({
      _id:interviewId,
      user:req.user.id
   })
   if(!interviewReport){
      return res.status(404).json({
         message:"Interview report not found"
      })
   }
   res.status(200).json({
      message:"Interview report fetched successfully",
      interviewReport
   })

}
const getallInterviewReportsController=async(req,res)=>{
   const interviewReports=await interviewReportModel.find({user:req.user.id}).sort({createdAt:-1}).select('-resume -selfDescription -jobDescription -_v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan')
   res.status(200).json({
      message:"Interview reports fetched successfully",
      interviewReports
   })
}
async function generateResumepdfController(req,res){
   const {interviewId}=req.params
   const interviewReport=await interviewReportModel.findById(interviewId)
   if(!interviewReport){
      return res.status(404).json({
         message:"Interview report not found"
      })
   }
   const pdfBuffer=await generateResumepdf({
      resume:interviewReport.resume,
      selfDescription:interviewReport.selfDescription,
      jobDescription:interviewReport.jobDescription
   })
   res.setHeader('Content-Type', 'application/pdf')
   res.setHeader('Content-Disposition', `attachment; filename=resume_${interviewId}.pdf`)
   res.send(pdfBuffer)
}
module.exports={
    generateInterviewReportController,
    generateInterviewReportByIdController,
      getallInterviewReportsController,
      generateResumepdfController
}