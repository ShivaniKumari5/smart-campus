const eventModel = require('../events/eventModel');
const joi = require('joi');
const bcrypt = require('bcrypt');
require("dotenv").config();
const jwt= require("jsonwebtoken");
const Joi = require('joi');
const { readAllUser } = require('../users/userController');

const salt = Number(process.env.SALT || 10);
const KEY = process.env.JWT_KEY || "project1"

// create
const addEvent = async(req,res)=>{
    try{
        const {title,description,venue,eventDate,startTime,endTime,competitionId} = req.body;
        const schema=Joi.object({
            title:Joi.string().min(3).max(100).required(),
            description:Joi.string().required(),
            venue:Joi.string().required(),
            eventDate:Joi.date().required(),
            startTime:Joi.string().pattern(/^([01]\d|2[0-3]):[0-5]\d$/).required(),
            endTime:Joi.string().pattern(/^([01]\d|2[0-3]):[0-5]\d$/).required(),
            competitionId:Joi.string().hex().length(24).allow("", null).optional(),
        })
        const {error,value}=schema.validate(req.body);
        if(error){
            console.log(error);
            return res.status(400).json({
                status: 400,
                success: false,
                message: error.details[0]?.message || error.message
            })
        }
        const eventObj= new eventModel();
        eventObj.title= req.body.title;
        eventObj.description= req.body.description;
        eventObj.venue= req.body.venue;
        eventObj.eventDate= req.body.eventDate;
        eventObj.startTime= req.body.startTime;
        eventObj.endTime= req.body.endTime;
        eventObj.competitionId= req.body.competitionId || null;

        await eventObj.save();

        res.status(200).json({
            status:200,
            success:true,
            data:eventObj,
            message:"Event added successfully"
        })

    }catch(error){
        console.log(error);
        res.status(500).json({
            status: 500,
            success: false,
            message: error.message
        })

    }
}
// read All
const fecthAllEvent = async(req,res)=>{
    try{
        const allEvents = await eventModel.find({isDeleted: false}).populate("competitionId", "title");
        return res.status(200).json({
            status:200,
            success:true,
            data:allEvents,
            message:" All events fetch successfully ",
        })

    }catch(error){
        console.log(error);
        res.status(500).json({
            status: 500,
            success: false,
            message: error.message
        })

    }
}
// readById
const readEventById = async(req,res)=>{
    try{
        const { _id } = req.body;
        if (!_id) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "_id is mandatory"
            })
        }
        const event = await eventModel.findById(req.body._id);
        return res.status(200).json({
            status: 200,
            success: true,
            data: event,
            message: "Event fetched successfully"
        })


    }catch(error){
        console.log(error);
        res.status(500).json({
            status: 500,
            success: false,
            message: error.message
        })
    }
}
//readOne
const fetchOne=  async(req,res)=>{
    try{
        const {title} = req.body;
        const schema=Joi.object({
            description:Joi.string().required()
        })
        const {error,value} = schema.validate(req.body);

        const singleEvent = await eventModel.findOne({description:req.body.description,isDeleted:false});
        res.status(200).json({
            status:200,
            success:true,
            data:singleEvent,
            message:"Event fetched successfully"
        });

    }catch(error){
        console.log(error);
        res.status(500).json({
            status: 500,
            success: false,
            message: error.message
        })
    }
}
//update
const updateEvent = async(req,res)=>{
    try{
        const {_id} = req.body;
        if(!_id){
            return res.status(400).json({
                status: 400,
                success: false,
                message: "_id is mandatory"
            })
        }
        const eventObj = await eventModel.findOne({_id:_id});
        if(!eventObj){
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Event not found"
            })
        }else{
            if (req.body.title) {
                eventObj.title = req.body.title;
            }
            if (req.body.description) {
                eventObj.description = req.body.description;
            }
            if (req.body.venue) {
                eventObj.venue = req.body.venue;
            }
            if (req.body.eventDate) {
                eventObj.eventDate = req.body.eventDate;
            }
            if (req.body.startTime) {
                eventObj.startTime = req.body.startTime;
            }
            if (req.body.endTime) {
                eventObj.endTime = req.body.endTime;
            }
            if (req.body.competitionId !== undefined) {
                eventObj.competitionId = req.body.competitionId || null;
            }
             if (req.body.status) {
                eventObj.status = req.body.status;
            }
            if (req.body.updatedAt) {
                eventObj.updatedAt = req.body.updatedAt;
            }
            await eventObj.save();
        }
        res.status(200).json({
            status: 200,
            success: true,
            data: eventObj,
            message: "Event updated successfully"
        })


    }catch(error){
        console.log(error);
        res.status(500).json({
            status: 500,
            success: false,
            message: error.message
        })

    }
}

//delete
const deleteEvent = async (req, res) => {
    try {
        const { _id } = req.body;
        if (!_id) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "_id is mandatory"
            })
        }
        const eventObj = await eventModel.findByIdAndUpdate(_id, { isDeleted: true });
        if (!eventObj) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Event not found"
            })
        } else {
            return res.status(200).json({
                status: 200,
                success: true,
                data: eventObj,
                message: "Event deleted successfully"
            })
        }


    } catch (error) {
        console.log(error);

        res.status(500).json({
            status: 500,
            success: false,
            message: error.details
        })
    }

}


module.exports ={addEvent,fecthAllEvent,readEventById,fetchOne,updateEvent,deleteEvent}