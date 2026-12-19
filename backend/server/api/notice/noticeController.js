const Joi = require("joi");
 const noticeModel = require('../notice/noticeModel');
const userModel = require("../users/userModel");

//create
const addNotice = async (req, res) => {
    try {
        const {  title,content,noticeType,targetAudience,createdBy,publishDate,expiryDate,status } = req.body;
        const schema = Joi.object({
            title: Joi.string().required(),
            content:Joi.string().required(),
            noticeType: Joi.string().required(),
            targetAudience:Joi.string().required(),
            createdBy:Joi.string().hex().length(24).required(),
            publishDate:Joi.date().required(),
            expiryDate:Joi.date().required(),

        })
        const { error, value } = schema.validate(req.body);
        if (error) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: error.message
            })
        }
        const user = await userModel.findById(value.createdBy);

if (!user) {
    return res.status(404).json({
        success: false,
        message: "Creator user not found"
    });
}

        const noticeObj = new noticeModel();
        noticeObj.title = req.body.title;
        noticeObj.content = req.body.content;
        noticeObj.noticeType = req.body.noticeType;
        noticeObj.targetAudience = req.body.targetAudience;
        noticeObj.createdBy = req.body.createdBy;
        noticeObj.publishDate = req.body.publishDate;
        noticeObj.expiryDate = req.body.expiryDate;
        noticeObj.status = req.body.status;

        await noticeObj.save();
        return res.status(200).json({
            status: 200,
            success: true,
            data: noticeObj,
            message: "Notice added  successfully"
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
const readAllNotice = async (req, res) => {
    try {
        const noticeObj = await noticeModel.find({ isDeleted: false }).populate("createdBy", "name");
        return res.status(200).json({
            status: 200,
            success: true,
            data: noticeObj,
            message: "All notice  fetched successfully"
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
const readNoticeById = async (req, res) => {
    try{
        const { _id } = req.body;
    if (!_id) {
        return res.status(400).json({
            status: 400,
            success: false,
            message: "_id is mandatory"
        })
    }
    const noticeObj = await noticeModel.findById(_id);
    res.status(200).json({
        status: 200,
        succes: true,
        data: noticeObj,
        message: "Notice fetched successfully"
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
const updateNotice = async(req,res)=>{
    try{
        const { _id } = req.body;
        if (!_id) {
        return res.status(400).json({
            status: 400,
            success: false,
            message: "_id is mandatory"
        })
    }
    const noticeObj = await noticeModel.findById(_id);
    if(!noticeObj){
        return res.status(400).json({
            status:400,
            success:false,
            message:"Notice not found"
        })
    }else{
        if (req.body.title) {
                noticeObj.title = req.body.title
            }
            if (req.body.content) {
                noticeObj.content = req.body.content
            }
            
            if (req.body.noticeType) {
                noticeObj.noticeType = req.body.noticeType
            }
             if (req.body.targetAudience) {
                noticeObj.targetAudience = req.body.targetAudience
            }
             if (req.body.createdBy) {
                noticeObj.createdBy = req.body.createdBy
            }
            if (req.body.publishDate) {
                noticeObj.publishDate = req.body.publishDate
            }
             if (req.body.expiryDate) {
                noticeObj.expiryDate = req.body.expiryDate
            }
            if (req.body.status) {
                noticeObj.status = req.body.status
            }
            
    }
    await noticeObj.save();
    return res.status(200).json({
        status:200,
        success:true,
        data:noticeObj,
        message:"Notice updated  successfully"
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
const deleteNotice = async(req,res)=>{
    try{
        const {_id}= req.body;
        if(!_id){
            return res.status(400).json({
                status: 400,
                success: false,
                message: "_id is mandatory"
            })
        }
        const noticeObj = await noticeModel.findByIdAndUpdate(_id,{isDeleted:true});
        if (!noticeObj) {
            res.status(400).json({
                status: 400,
                success: false,
                message: "Notice not found"
            })
        } else {
            res.status(200).json({
                status: 200,
                success: true,
                data: noticeObj,
                message: "Notice  deleted successfully"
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
    addNotice,readAllNotice,readNoticeById,updateNotice,deleteNotice
}