const Joi = require("joi");
const roomModel = require('../rooms/roomModel');

//create
const addRoom = async (req, res) => {
    try {
        const { roomNumber, roomName, timing, competitionId, resources } = req.body;
        const schema = Joi.object({
            roomNumber: Joi.string().min(10).max(25).required(),
            roomName: Joi.string().required(),
            resources: Joi.array().required(),
            competitionId: Joi.string().hex().length(24).required(),
            timing: Joi.string().required(),

        })
        const { error, value } = schema.validate(req.body);
        if (error) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: error.message
            })
        }

        const roomObj = new roomModel();
        roomObj.roomName = req.body.roomName;
        roomObj.roomNumber = req.body.roomNumber;
        roomObj.resources = req.body.resources;
        roomObj.competitionId = req.body.competitionId;
        roomObj.timing = req.body.timing;


        await roomObj.save();
        return res.status(200).json({
            status: 200,
            success: true,
            data: roomObj,
            message: "Room added  successfully"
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
const readAllRoom = async (req, res) => {
    try {
        const roomObj = await roomModel.find({ isDeleted: false });
        return res.status(200).json({
            status: 200,
            success: true,
            data: roomObj,
            message: "All rooms  fetched successfully"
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
const readRoomById = async (req, res) => {
    try {
        const { _id } = req.body;
        if (!_id) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "_id is mandatory"
            })
        }
        const roomObj = await roomModel.findById(_id);
        res.status(200).json({
            status: 200,
            succes: true,
            data: roomObj,
            message: "Room fetched successfully"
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
//update
const updateRoom = async (req, res) => {
    try {
        const { _id } = req.body;
        if (!_id) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "_id is mandatory"
            })
        }
        const roomObj = await roomModel.findById(_id);
        if (!roomObj) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Room not found"
            })
        } else {
            if (req.body.roomName) {
                roomObj.roomName = req.body.roomName
            }
            if (req.body.roomNumber) {
                roomObj.roomNumber = req.body.roomNumber
            }

            if (req.body.timing) {
                roomObj.timing = req.body.timing
            }
            if (req.body.resources) {
                roomObj.resources = req.body.resources
            }
            if (req.body.competitionId) {
                roomObj.competitionId = req.body.competitionId
            }


        }
        await roomObj.save();
        return res.status(200).json({
            status: 200,
            success: true,
            data: roomObj,
            message: "Room updated  successfully"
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
//delete
const deleteRoom = async (req, res) => {
    try {
        const { _id } = req.body;
        if (!_id) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "_id is mandatory"
            })
        }
        const roomObj = await roomModel.findByIdAndUpdate(_id, { isDeleted: true });
        if (!roomObj) {
            res.status(400).json({
                status: 400,
                success: false,
                message: "Room not found"
            })
        } else {
            res.status(200).json({
                status: 200,
                success: true,
                data: roomObj,
                message: "Room  deleted successfully"
            })
        }

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            status: 500,
            success: false,
            message: error.message
        })
    }
}
module.exports = {
    addRoom, readAllRoom, readRoomById, updateRoom, deleteRoom
}