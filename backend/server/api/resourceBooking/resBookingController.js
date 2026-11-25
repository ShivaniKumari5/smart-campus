const Joi = require("joi");
 const resBookingModel = require('../resourceBooking/resBookingModel');// compRegsModel =>filename

//create
const addResBooking = async (req, res) => {
    try {
        const { resourceId, userId, purpose, bookingDate, startTime,endTime,bookingStatus,approvedBy } = req.body;
        const schema = Joi.object({
            resourceId: Joi.string().hex().length(24).required(),
            userId:Joi.string().hex().length(24).required(),
            purpose: Joi.string().required(),
            bookingDate: Joi.date().required(),
            bookingStatus:Joi.string(),
            approvedBy:Joi.string(),
            startTime:Joi.string().pattern(/^([01]\d|2[0-3]):[0-5]\d$/).required(),
            endTime:Joi.string().pattern(/^([01]\d|2[0-3]):[0-5]\d$/).required(),

        })
        const { error, value } = schema.validate(req.body);
        if (error) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: error.message
            })
        }

        const resObj = new resBookingModel();
        resObj.resourceId = req.body.resourceId;
        resObj.userId = req.body.userId;
        resObj.purpose = req.body.purpose;
        resObj.bookingDate = req.body.bookingDate;
        resObj.bookingStatus = req.body.bookingStatus;
        resObj.approvedBy = req.body.approvedBy;
        resObj.startTime = req.body.startTime;
        resObj.startTime = req.body.startTime;

        await resObj.save();
        return res.status(200).json({
            status: 200,
            success: true,
            data: resObj,
            message: "Resource booked  successfully"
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
const readAllResourcesBooking = async (req, res) => {
    try {
        const resObj = await resBookingModel.find({ isDeleted: false }).populate("userId", "name")
        .populate("resourceId","name");
        return res.status(200).json({
            status: 200,
            success: true,
            data: resObj,
            message: "All resources booking fetched successfully"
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
const readResBookingById = async (req, res) => {
    try{
        const { _id } = req.body;
    if (!_id) {
        return res.status(400).json({
            status: 400,
            success: false,
            message: "_id is mandatory"
        })
    }
    const resObj = await resBookingModel.findById(_id);
    res.status(200).json({
        status: 200,
        succes: true,
        data: resObj,
        message: "ResourceBooking fetched successfully"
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
const updateResBooking = async(req,res)=>{
    try{
        const { _id } = req.body;
        if (!_id) {
        return res.status(400).json({
            status: 400,
            success: false,
            message: "_id is mandatory"
        })
    }
    const resObj = await resBookingModel.findById(_id);
    if(!resObj){
        return res.status(400).json({
            status:400,
            success:false,
            message:"Resource booking not found"
        })
    }else{
        if (req.body.resourceId) {
                resObj.resourceId = req.body.resourceId
            }
            if (req.body.userId) {
                resObj.userId = req.body.userId
            }
            
            if (req.body.purpose) {
                resObj.purpose = req.body.purpose
            }
             if (req.body.startTime) {
                resObj.startTime = req.body.startTime
            }
             if (req.body.endTime) {
                resObj.endTime = req.body.endTime
            }
            if (req.body.bookingStatus) {
                resObj.bookingStatus = req.body.bookingStatus
            }
             if (req.body.approvedBy) {
                resObj.approvedBy = req.body.approvedBy
            }
            if (req.body.bookingDate) {
                resObj.bookingDate = req.body.bookingDate
            }
    }
    await resObj.save();
    return res.status(200).json({
        status:200,
        success:true,
        data:resObj,
        message:"ResourceBooking updated  successfully"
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
const deleteResBooking = async(req,res)=>{
    try{
        const {_id}= req.body;
        if(!_id){
            return res.status(400).json({
                status: 400,
                success: false,
                message: "_id is mandatory"
            })
        }
        const resObj = await resBookingModel.findByIdAndUpdate(_id,{isDeleted:true});
        if (!resObj) {
            res.status(400).json({
                status: 400,
                success: false,
                message: "Resource booked not found"
            })
        } else {
            res.status(200).json({
                status: 200,
                success: true,
                data: resObj,
                message: "Resource booked deleted successfully"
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
    addResBooking,readAllResourcesBooking,readResBookingById,updateResBooking,deleteResBooking
}