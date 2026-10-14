const Joi = require("joi");
 const compalintModel = require('../complaint/complaintModel');

//create
const addComplaint = async (req, res) => {
    try {
        const {  userId,title,category,description,complaintStatus,adadminRemarks,resolutionDetails,resolvedAt } = req.body;
        const schema = Joi.object({
            userId:Joi.string().hex().length(24).required(),
            title: Joi.string().min(10).max(25).required(),
            category:Joi.string().required(),
            description: Joi.string().required(),
            assignedTo:Joi.string().required(),
            complaintStatus:Joi.string().required(),
            adminRemarks:Joi.string().required(),
            resolutionDetails:Joi.string().required(),
            resolvedAt:Joi.date().required()

        })
        const { error, value } = schema.validate(req.body);
        if (error) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: error.message
            })
        }

        const complaintObj = new compalintModel();
        complaintObj.title = req.body.title;
        complaintObj.category = req.body.category;
        complaintObj.userId = req.body.userId;
        complaintObj.description = req.body.description;
        complaintObj.complaintStatus = req.body.complaintStatus;
        complaintObj.assignedTo = req.body.assignedTo;
        complaintObj.adminRemarks = req.body.adminRemarks;
        complaintObj.resolutionDetails = req.body.resolutionDetails;
        complaintObj.resolvedAt = req.body.resolvedAt;

        await complaintObj.save();
        return res.status(200).json({
            status: 200,
            success: true,
            data: complaintObj,
            message: "Complaint added  successfully"
        })

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            status: 500,
            success: false,
            message: error.message
        })

    }
}
//readAll
const readAllComplaints = async (req, res) => {
    try {
        const complaintObj = await compalintModel.find({ isDeleted: false });
        return res.status(200).json({
            status: 200,
            success: true,
            data: complaintObj,
            message: "All complaint  fetched successfully"
        })

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            status: 500,
            success: false,
            message: error.details
        })

    }
}
//readById
const readComplaintById = async (req, res) => {
    try{
        const { _id } = req.body;
    if (!_id) {
        return res.status(400).json({
            status: 400,
            success: false,
            message: "_id is mandatory"
        })
    }
    const complaintObj = await compalintModel.findById(_id);
    res.status(200).json({
        status: 200,
        succes: true,
        data: complaintObj,
        message: "Complaint fetched successfully"
    })
    }catch(error){
        console.log(error);
        return res.status(500).json({
            status: 500,
            success: false,
            message: error.details
        })
    }
}
//update
const updateComplaint = async(req,res)=>{
    try{
        const { _id } = req.body;
        if (!_id) {
        return res.status(400).json({
            status: 400,
            success: false,
            message: "_id is mandatory"
        })
    }
    const complaintObj = await compalintModel.findById(_id);
    if(!complaintObj){
        return res.status(400).json({
            status:400,
            success:false,
            message:"Resource booking not found"
        })
    }else{
        if (req.body.title) {
                complaintObj.title = req.body.title
            }
            if (req.body.userId) {
                complaintObj.userId = req.body.userId
            }
            
            if (req.body.category) {
                complaintObj.category = req.body.category
            }
             if (req.body.description) {
                complaintObj.description = req.body.description
            }
             if (req.body.assignedTo) {
                complaintObj.assignedTo = req.body.assignedTo
            }
            if (req.body.complaintStatus) {
                complaintObj.complaintStatus = req.body.complaintStatus
            }
             if (req.body.adminRemarks) {
                complaintObj.adminRemarks = req.body.adminRemarks
            }
            if (req.body.resolutionDetails) {
                complaintObj.resolutionDetails = req.body.resolutionDetails
            }
            if (req.body.resolvedAt) {
                complaintObj.resolvedAt = req.body.resolvedAt
            }
    }
    await complaintObj.save();
    return res.status(200).json({
        status:200,
        success:true,
        data:complaintObj,
        message:"Complaint updated  successfully"
    })
    }catch(error){
        console.log(error);
        return res.status(500).json({
            status: 500,
            success: false,
            message: error.message
        })
    }
}
//delete
const deleteComplaint = async(req,res)=>{
    try{
        const {_id}= req.body;
        if(!_id){
            return res.status(400).json({
                status: 400,
                success: false,
                message: "_id is mandatory"
            })
        }
        const complaintObj = await compalintModel.findByIdAndUpdate(_id,{isDeleted:true});
        if (!resObj) {
            res.status(400).json({
                status: 400,
                success: false,
                message: "Complaint not found"
            })
        } else {
            res.status(200).json({
                status: 200,
                success: true,
                data: complaintObj,
                message: "Complaint  deleted successfully"
            })
        }

    }catch(error){
        console.log(error);
        return res.status(500).json({
            status: 500,
            success: false,
            message: error.message
        })
    }
}
module.exports={
    addComplaint,readAllComplaints,readComplaintById,updateComplaint,deleteComplaint
}