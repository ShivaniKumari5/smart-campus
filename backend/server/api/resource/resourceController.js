const Joi = require('joi');
const resourceModel = require('../resource/resourceModel');

//create
const addResource = async (req, res) => {
    try {
        const { name, type, location, capacity, availabilityStatus, description, status } = req.body;
        const schema = Joi.object({
            name: Joi.string().required(),
            type: Joi.string().required(),
            description: Joi.string().min(10).max(25).required(),
            location: Joi.string().required(),
            capacity: Joi.number().required(),
            availabilityStatus: Joi.string().required(),
            status: Joi.string().required(),
        })
        const { error, value } = schema.validate(req.body);
        if (error) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: error.message
            })
        }

        const resObj = new resourceModel();
        resObj.name = req.body.name;
        resObj.type = req.body.type;
        resObj.description = req.body.description;
        resObj.location = req.body.location;
        resObj.availabilityStatus = req.body.availabilityStatus;
        resObj.capacity = req.body.capacity;
        resObj.status = req.body.status;

        await resObj.save();
        return res.status(200).json({
            status: 200,
            success: true,
            data: resObj,
            message: "Resource created successfully"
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
//read All
const readAllRes = async (req, res) => {
    try {
        const resObj = await resourceModel.find({ isDeleted: false });
        return res.status(200).json({
            status: 200,
            success: true,
            data: resObj,
            message: "Resources fetched successfully"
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
const readResById = async (req, res) => {
    try{
        const { _id } = req.body;
    if (!_id) {
        return res.status(400).json({
            status: 400,
            success: false,
            message: "_id is mandatory"
        })
    }
    const resObj = await resourceModel.findById(_id);
    res.status(200).json({
        status: 200,
        succes: true,
        data: resObj,
        message: "Resource fetched successfully"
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
const updateRes = async(req,res)=>{
    try{
        const { _id } = req.body;
        if (!_id) {
        return res.status(400).json({
            status: 400,
            success: false,
            message: "_id is mandatory"
        })
    }
    const resObj = await resourceModel.findById(_id);
    if(!resObj){
        return res.status(400).json({
            status:400,
            success:false,
            message:"Resource not found"
        })
    }else{
        if (req.body.location) {
                resObj.location = req.body.location
            }
            if (req.body.description) {
                resObj.description = req.body.description
            }
            if (req.body.type) {
                resObj.type = req.body.type
            }
            if (req.body.status) {
                resObj.status = req.body.status
            }
             if (req.body.capacity) {
                resObj.capacity = req.body.capacity
            }
            if (req.body.availabilityStatus) {
                resObj.availabilityStatus = req.body.availabilityStatus
            }
             if (req.body.name) {
                resObj.name = req.body.name
            }
            
    }
    await resObj.save();
    return res.status(200).json({
        status:200,
        success:true,
        data:resObj,
        message:"Resources updated  successfully"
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
const deleteRes = async(req,res)=>{
    try{
        const {_id}= req.body;
        if(!_id){
            return res.status(400).json({
                status: 400,
                success: false,
                message: "_id is mandatory"
            })
        }
        const resObj = await resourceModel.findByIdAndUpdate(_id,{isDeleted:true});
        if (!resObj) {
            res.status(400).json({
                status: 400,
                success: false,
                message: "Resource not found"
            })
        } else {
            res.status(200).json({
                status: 200,
                success: true,
                data: resObj,
                message: "Resources deleted successfully"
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
module.exports ={addResource,readAllRes,readResById,updateRes,deleteRes}