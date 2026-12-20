const Joi = require('joi');
const resourceModel = require('../resource/resourceModel');

//create
const addResource = async (req, res) => {
    try {
        const { name, type, location, capacity, totalQuantity, availabilityStatus, description, status } = req.body;
        const schema = Joi.object({
            name: Joi.string().required(),
            type: Joi.string().required(),
            description: Joi.string().allow("").optional(),
            location: Joi.string().required(),
            capacity: Joi.number().min(0).optional(),
            totalQuantity: Joi.number().min(1).optional(),
            availabilityStatus: Joi.string().optional(),
            status: Joi.string().optional(),
        })
        const { error, value } = schema.validate(req.body);
        if (error) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: error.message
            })
        }

        const qty = Number(req.body.totalQuantity ?? req.body.capacity ?? 0);
        const resObj = new resourceModel();
        resObj.name = req.body.name;
        resObj.type = req.body.type;
        resObj.description = req.body.description || "";
        resObj.location = req.body.location;
        resObj.availabilityStatus = req.body.availabilityStatus || (qty > 0 ? "available" : "unavailable");
        resObj.capacity = qty;
        resObj.totalQuantity = qty;
        resObj.availableQuantity = qty;
        resObj.status = req.body.status || "active";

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
             if (req.body.capacity !== undefined) {
                resObj.capacity = Number(req.body.capacity);
            }
            if (req.body.totalQuantity !== undefined) {
                const newTotal = Number(req.body.totalQuantity);
                const oldTotal = resObj.totalQuantity || resObj.capacity || 0;
                const diff = newTotal - oldTotal;
                resObj.totalQuantity = newTotal;
                resObj.capacity = newTotal;
                resObj.availableQuantity = Math.max(0, (resObj.availableQuantity ?? oldTotal) + diff);
            }
            if (req.body.availableQuantity !== undefined) {
                resObj.availableQuantity = Number(req.body.availableQuantity);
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