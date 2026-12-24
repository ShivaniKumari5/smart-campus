const Joi = require('joi');
const competitionModel = require('../competition/competitionModel');

//create
const addCompetition = async (req, res) => {
    try {
        const { eventId, title, description, venue, competitionDate, registrationLastDate, createdBy } = req.body;
        const schema = Joi.object({
            eventId: Joi.string().hex().length(24).required(),
            title: Joi.string().min(3).max(50).required(),
            description: Joi.string().min(5).max(200).required(),
            venue: Joi.string().required(),
            competitionDate: Joi.date().required(),
            registrationLastDate: Joi.date().required(),
            createdBy: Joi.string().required(),
            facultyId: Joi.string().hex().length(24).allow(""),
        })
        const { error, value } = schema.validate(req.body);
        if (error) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: error.message
            })
        }

        const compObj = new competitionModel();
        compObj.eventId = req.body.eventId;
        compObj.title = req.body.title;
        compObj.description = req.body.description;
        compObj.venue = req.body.venue;
        compObj.competitionDate = req.body.competitionDate;
        compObj.registrationLastDate = req.body.registrationLastDate;
        compObj.createdBy = req.body.createdBy;
        if (req.body.facultyId) {
            compObj.facultyId = req.body.facultyId;
        }

        await compObj.save();
        return res.status(200).json({
            status: 200,
            success: true,
            data: compObj,
            message: "Competition created successfully"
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
const readAllCompetition = async (req, res) => {
    try {
        const compObj = await competitionModel.find({ isDeleted: false })
         .populate("eventId","title")
         .populate("facultyId","name");
        return res.status(200).json({
            status: 200,
            success: true,
            data: compObj,
            message: "Competition fetched successfully"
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
const readCompById = async (req, res) => {
    try{
        const { _id } = req.body;
    if (!_id) {
        return res.status(400).json({
            status: 400,
            success: false,
            message: "_id is mandatory"
        })
    }
    const compObj = await competitionModel.findById(_id);
    res.status(200).json({
        status: 200,
        succes: true,
        data: compObj,
        message: "group fetched successfully"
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
const updateComp = async(req,res)=>{
    try{
        const { _id } = req.body;
        if (!_id) {
        return res.status(400).json({
            status: 400,
            success: false,
            message: "_id is mandatory"
        })
    }
    const compObj = await competitionModel.findById(_id);
    if(!compObj){
        return res.status(400).json({
            status:400,
            success:false,
            message:"Competition not found"
        })
    }else{
        if (req.body.title) {
                compObj.title = req.body.title
            }
            if (req.body.description) {
                compObj.description = req.body.description
            }
            if (req.body.eventId) {
                compObj.eventId = req.body.eventId
            }
            if (req.body.status) {
                compObj.status = req.body.status
            }
             if (req.body.venue) {
                compObj.venue = req.body.venue
            }
            if (req.body.competitionDate) {
                compObj.competitionDate = req.body.competitionDate
            }
             if (req.body.registrationLastDate) {
                compObj.registrationLastDate = req.body.registrationLastDate
            }
            if (req.body.createdBy) {
                compObj.createdBy = req.body.createdBy
            }
            if (req.body.facultyId) {
                compObj.facultyId = req.body.facultyId
            }
    }
    await compObj.save();
    return res.status(200).json({
        status:200,
        success:true,
        data:compObj,
        message:"Competition updated  successfully"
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
const deleteComp = async(req,res)=>{
    try{
        const {_id}= req.body;
        if(!_id){
            return res.status(400).json({
                status: 400,
                success: false,
                message: "_id is mandatory"
            })
        }
        const compObj = await competitionModel.findByIdAndUpdate(_id,{isDeleted:true});
        if (!compObj) {
            res.status(400).json({
                status: 400,
                success: false,
                message: "Competition not found"
            })
        } else {
            res.status(200).json({
                status: 200,
                success: true,
                data: compObj,
                message: "Competition deleted successfully"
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
//read competitions of one teacher (body: facultyId)
const readCompByFaculty = async (req, res) => {
    try {
        const { facultyId } = req.body;
        if (!facultyId) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "facultyId is mandatory"
            })
        }
        const compObj = await competitionModel.find({ facultyId: facultyId, isDeleted: false })
            .populate("eventId", "title");
        return res.status(200).json({
            status: 200,
            success: true,
            data: compObj,
            message: "Faculty competitions fetched successfully"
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
module.exports ={addCompetition,readAllCompetition,readCompById,updateComp,deleteComp,readCompByFaculty}