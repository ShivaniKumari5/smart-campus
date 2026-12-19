const Joi = require("joi");
 const complaintModel = require('../complaint/complaintModel');

//create
const addComplaint = async (req, res) => {
    try {
        const {  userId,title,category,description,complaintStatus,adminRemarks,resolutionDetails,resolvedAt } = req.body;
        const schema = Joi.object({
            userId:Joi.string().hex().length(24).required(),
            title: Joi.string().required(),
            category:Joi.string().required(),
            description: Joi.string().required(),
            assignedTo:Joi.string(),
            complaintStatus:Joi.string(),
            adminRemarks:Joi.string(),
            resolutionDetails:Joi.string(),
            resolvedAt:Joi.date()

        })
        const { error, value } = schema.validate(req.body);
        if (error) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: error.message
            })
        }

        const complaintObj = new complaintModel();
        complaintObj.title = req.body.title;
        complaintObj.category = req.body.category;
        complaintObj.userId = req.body.userId;
        complaintObj.description = req.body.description;
        complaintObj.complaintStatus = req.body.complaintStatus;
        complaintObj.assignedTo = req.body.assignedTo;
        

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
        const complaintObj = await complaintModel.find({ isDeleted: false })
            .populate("userId", "name")
            .populate("assignedTo", "name");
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
    const complaintObj = await complaintModel.findById(_id);
    res.status(200).json({
        status: 200,
        success: true,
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
    const complaintObj = await complaintModel.findById(_id);
    if(!complaintObj){
        return res.status(400).json({
            status:400,
            success:false,
            message: "Complaint not found"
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
            // resolved complaint gets resolved date
            if (req.body.complaintStatus === "resolved") {
                complaintObj.resolvedAt = Date.now();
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
        const complaintObj = await complaintModel.findByIdAndUpdate(_id,{isDeleted:true});
        if (!complaintObj) {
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

//read complaints of one user (body: userId)
const readComplaintByUser = async (req, res) => {
    try {
        const { userId } = req.body;
        if (!userId) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "userId is mandatory"
            })
        }
        const complaintObj = await complaintModel.find({ userId: userId, isDeleted: false });
        return res.status(200).json({
            status: 200,
            success: true,
            data: complaintObj,
            message: "My complaints fetched successfully"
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


//read complaints assigned to one teacher (body: facultyId) - teacher can only view
const readComplaintByFaculty = async (req, res) => {
    try {
        const { facultyId } = req.body;
        if (!facultyId) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "facultyId is mandatory"
            })
        }
        const complaintObj = await complaintModel.find({ assignedTo: facultyId, isDeleted: false })
            .populate("userId", "name");
        return res.status(200).json({
            status: 200,
            success: true,
            data: complaintObj,
            message: "Assigned complaints fetched successfully"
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

module.exports = {addComplaint,readAllComplaints,readComplaintById,updateComplaint,deleteComplaint,readComplaintByUser,readComplaintByFaculty}
