const Joi = require("joi");
 const compRegistrationModel = require('../compRegistration/compRegsModel');
const competitionModel = require('../competition/competitionModel');// compRegsModel =>filename

//create
const addCompReg = async (req, res) => {
    try {
        const { eventId, competitionId, userId, teamName, registrationDate, result, position } = req.body;
        const schema = Joi.object({
            eventId: Joi.string().hex().length(24).allow(""),
            competitionId:Joi.string().hex().length(24).required(),
            userId:Joi.string().hex().length(24).required(),
            teamName: Joi.string().max(50).allow(""),
            registrationDate: Joi.date().allow(""),
        })
        const { error, value } = schema.validate(req.body);
        if (error) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: error.message
            })
        }

        // student can register only once for a competition
        const already = await compRegistrationModel.findOne({
            competitionId: req.body.competitionId,
            userId: req.body.userId,
            isDeleted: false
        });
        if (already) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "You are already registered for this competition"
            })
        }
        // take eventId from the competition
        const comp = await competitionModel.findById(req.body.competitionId);
        if (!comp) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Competition not found"
            })
        }

        const compRegObj = new compRegistrationModel();
        compRegObj.eventId = comp.eventId;
        compRegObj.competitionId = req.body.competitionId;
        compRegObj.userId = req.body.userId;
        compRegObj.teamName = req.body.teamName;
        compRegObj.registrationDate = req.body.registrationDate || Date.now();

        await compRegObj.save();
        return res.status(200).json({
            status: 200,
            success: true,
            data: compRegObj,
            message: "Registered  successfully"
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
        const compRegObj = await compRegistrationModel.find({ isDeleted: false })
            .populate("userId", "name email")
            .populate({ path: "competitionId", select: "title facultyId", populate: { path: "facultyId", select: "name" } });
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
    const compRegObj = await compRegistrationModel.findById(_id)
        .populate("userId", "name")
        .populate("competitionId", "title")
        .populate("eventId", "title");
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
//read registrations of one competition (body: competitionId) -> teacher uses this
const readRegByComp = async (req, res) => {
    try {
        const { competitionId } = req.body;
        if (!competitionId) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "competitionId is mandatory"
            })
        }
        const compRegObj = await compRegistrationModel.find({ competitionId: competitionId, isDeleted: false })
            .populate("userId", "name email phone");
        return res.status(200).json({
            status: 200,
            success: true,
            data: compRegObj,
            message: "Registrations fetched successfully"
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
//read registrations of one student (body: userId) -> student uses this
const readRegByUser = async (req, res) => {
    try {
        const { userId } = req.body;
        if (!userId) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "userId is mandatory"
            })
        }
        const compRegObj = await compRegistrationModel.find({ userId: userId, isDeleted: false })
            .populate("competitionId", "title competitionDate venue")
            .populate("eventId", "title");
        return res.status(200).json({
            status: 200,
            success: true,
            data: compRegObj,
            message: "My registrations fetched successfully"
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
//teacher approves or rejects (body: _id, status = "approved" / "rejected")
const changeRegStatus = async (req, res) => {
    try {
        const { _id, status } = req.body;
        if (!_id || !["approved", "rejected"].includes(status)) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "_id and status (approved/rejected) are mandatory"
            })
        }
        const compRegObj = await compRegistrationModel.findById(_id);
        if (!compRegObj) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Registration not found"
            })
        }
        // only the teacher assigned to this competition can do this
        const comp = await competitionModel.findById(compRegObj.competitionId);
        if (!comp || String(comp.facultyId) !== String(req.body.facultyId)) {
            return res.status(403).json({
                status: 403,
                success: false,
                message: "This competition is not assigned to you"
            })
        }
        compRegObj.status = status;
        await compRegObj.save();
        return res.status(200).json({
            status: 200,
            success: true,
            data: compRegObj,
            message: "Registration " + status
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
//teacher declares result (body: _id, position = "1" / "2" / "3" / "participant")
const declareResult = async (req, res) => {
    try {
        const { _id, position } = req.body;
        if (!_id || !["1", "2", "3", "participant"].includes(String(position))) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "_id and position (1/2/3/participant) are mandatory"
            })
        }
        const compRegObj = await compRegistrationModel.findById(_id);
        if (!compRegObj) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Registration not found"
            })
        }
        // only the teacher assigned to this competition can do this
        const comp = await competitionModel.findById(compRegObj.competitionId);
        if (!comp || String(comp.facultyId) !== String(req.body.facultyId)) {
            return res.status(403).json({
                status: 403,
                success: false,
                message: "This competition is not assigned to you"
            })
        }
        if (compRegObj.status !== "approved") {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Only approved students can get a result"
            })
        }
        compRegObj.position = String(position);
        compRegObj.result = position == "participant" ? "participated" : "winner";
        await compRegObj.save();
        return res.status(200).json({
            status: 200,
            success: true,
            data: compRegObj,
            message: "Result declared successfully"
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
module.exports={
    addCompReg,readAllRegistration,readRegById,updateRegistration,deleteRegistration,
    readRegByComp,readRegByUser,changeRegStatus,declareResult
}