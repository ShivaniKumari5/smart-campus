const Joi = require("joi");
 const compRegistrationModel = require('../compRegistration/compRegsModel');// compRegsModel =>filename

//create
const addCompReg = async (req, res) => {
    try {
        const { eventId, competitionId, userId, teamName, registrationDate, result, position } = req.body;
        const schema = Joi.object({
            eventId: Joi.string().hex().length(24).required(),
            competitionId:Joi.string().hex().length(24).required(),
            userId:Joi.string().hex().length(24).required(),
            teamName: Joi.string().min(10).max(25).required(),
            registrationDate: Joi.date().required(),
        })
        const { error, value } = schema.validate(req.body);
        if (error) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: error.message
            })
        }

        const compRegObj = new compRegistrationModel();
        compRegObj.eventId = req.body.eventId;
        compRegObj.competitionId = req.body.competitionId;
        compRegObj.userId = req.bodposition
        compRegObj.teamName = req.body.teamName;
        compRegObj.registrationDate = req.body.registrationDate;
        compRegObj.result = req.body.result;
        compRegObj.position = req.body.position;

        await compRegObj.save();
        return res.status(200).json({
            status: 200,
            success: true,
            data: compRegObj,
            message: "Registration  successfully"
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
const readAllRegistration = async (req, res) => {
    try {
        const compRegObj = await compRegistrationModel.find({ isDeleted: false });
        return res.status(200).json({
            status: 200,
            success: true,
            data: compRegObj,
            message: "All registration fetched successfully"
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
const readRegById = async (req, res) => {
    try{
        const { _id } = req.body;
    if (!_id) {
        return res.status(400).json({
            status: 400,
            success: false,
            message: "_id is mandatory"
        })
    }
    const compRegObj = await compRegistrationModel.findById(_id);
    res.status(200).json({
        status: 200,
        succes: true,
        data: compRegObj,
        message: "Registration fetched successfully"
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
const updateRegistration = async(req,res)=>{
    try{
        const { _id } = req.body;
        if (!_id) {
        return res.status(400).json({
            status: 400,
            success: false,
            message: "_id is mandatory"
        })
    }
    const compRegObj = await compRegistrationModel.findById(_id);
    if(!compRegObj){
        return res.status(400).json({
            status:400,
            success:false,
            message:"Registration not found"
        })
    }else{
        if (req.body.competitionId) {
                compRegObj.competitionId = req.body.competitionId
            }
            if (req.body.userId) {
                compRegObj.userId = req.body.userId
            }
            if (req.body.eventId) {
                compRegObj.eventId = req.body.eventId
            }
            if (req.body.status) {
                compRegObj.status = req.body.status
            }
             if (req.body.result) {
                compRegObj.result = req.body.result
            }
            if (req.body.position) {
                compRegObj.position = req.body.position
            }
             if (req.body.teamName) {
                compRegObj.teamName = req.body.teamName
            }
            if (req.body.registrationDate) {
                compRegObj.registrationDate = req.body.registrationDate
            }
    }
    await compRegObj.save();
    return res.status(200).json({
        status:200,
        success:true,
        data:compRegObj,
        message:"Registration updated  successfully"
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
const deleteRegistration = async(req,res)=>{
    try{
        const {_id}= req.body;
        if(!_id){
            return res.status(400).json({
                status: 400,
                success: false,
                message: "_id is mandatory"
            })
        }
        const compRegObj = await compRegistrationModel.findByIdAndUpdate(_id,{isDeleted:true});
        if (!compRegObj) {
            res.status(400).json({
                status: 400,
                success: false,
                message: "Registration not found"
            })
        } else {
            res.status(200).json({
                status: 200,
                success: true,
                data: compRegObj,
                message: "Registration deleted successfully"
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
    addCompReg,readAllRegistration,readRegById,updateRegistration,deleteRegistration
}