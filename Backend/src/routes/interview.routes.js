const express=require('express')
const userAuth = require('../middlewares/auth.middleware')
const {generateInterviewReportController,generateInterviewReportByIdController,getallInterviewReportsController,generateResumepdfController} = require('../controllers/interview.controller')
const upload = require('../middlewares/file.middleware')
const interviewRouter=express.Router()

interviewRouter.post('/',userAuth,upload.single("resume"),generateInterviewReportController)
interviewRouter.get('/:interviewId',userAuth,generateInterviewReportByIdController)
interviewRouter.get('/',userAuth,getallInterviewReportsController)
interviewRouter.get('/resume/pdf/:interviewId',userAuth,generateResumepdfController)
module.exports=interviewRouter