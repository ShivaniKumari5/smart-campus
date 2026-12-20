const Joi = require("joi");
const resBookingModel = require('../resourceBooking/resBookingModel');
const resourceModel = require('../resource/resourceModel');
const eventModel = require('../events/eventModel');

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
        const resObj = await resBookingModel
            .find({ isDeleted: false })
            .populate("userId", "name")
            .populate("resourceId", "name type totalQuantity availableQuantity capacity location")
            .populate("eventId", "title venue eventDate startTime endTime")
            .sort({ createdAt: -1 });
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
// Assign resource with quantity to an event (Faculty/Admin)
const assignResourceToEvent = async (req, res) => {
    try {
        const schema = Joi.object({
            resourceId: Joi.string().hex().length(24).required(),
            eventId: Joi.string().hex().length(24).required(),
            userId: Joi.string().hex().length(24).allow("", null).optional(),
            quantity: Joi.number().integer().min(1).required(),
            purpose: Joi.string().allow("", null).optional(),
            bookingDate: Joi.date().optional(),
            startTime: Joi.string().allow("", null).optional(),
            endTime: Joi.string().allow("", null).optional(),
        });

        const { error, value } = schema.validate(req.body);
        if (error) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: error.details[0]?.message || error.message,
            });
        }

        const resource = await resourceModel.findOne({ _id: value.resourceId, isDeleted: false });
        if (!resource) {
            return res.status(404).json({
                status: 404,
                success: false,
                message: "Resource not found",
            });
        }

        const event = await eventModel.findOne({ _id: value.eventId, isDeleted: false });
        if (!event) {
            return res.status(404).json({
                status: 404,
                success: false,
                message: "Event not found",
            });
        }

        // Support legacy resources that only had `capacity`
        if ((!resource.totalQuantity || resource.totalQuantity === 0) && resource.capacity > 0) {
            resource.totalQuantity = resource.capacity;
            resource.availableQuantity = resource.capacity;
        }

        const available = resource.availableQuantity ?? 0;
        if (value.quantity > available) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: `Only ${available} ${resource.name}(s) available to assign`,
            });
        }

        resource.availableQuantity = available - value.quantity;
        resource.availabilityStatus = resource.availableQuantity > 0 ? "available" : "unavailable";
        resource.updatedAt = new Date();
        await resource.save();

        const bookingObj = new resBookingModel({
            resourceId: value.resourceId,
            eventId: value.eventId,
            userId: value.userId || null,
            quantity: value.quantity,
            purpose: value.purpose || `Assigned to ${event.title}`,
            bookingDate: value.bookingDate || event.eventDate || new Date(),
            startTime: value.startTime || event.startTime || "",
            endTime: value.endTime || event.endTime || "",
            bookingStatus: "assigned",
            returnStatus: "assigned",
        });

        await bookingObj.save();

        return res.status(200).json({
            status: 200,
            success: true,
            data: bookingObj,
            message: `${value.quantity} ${resource.name}(s) assigned to ${event.title}`,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            status: 500,
            success: false,
            message: error.message,
        });
    }
};

// Mark assigned resource as returned or not_returned after event ends
const markResourceReturn = async (req, res) => {
    try {
        const schema = Joi.object({
            _id: Joi.string().hex().length(24).required(),
            returnStatus: Joi.string().valid("returned", "not_returned").required(),
            returnRemarks: Joi.string().allow("", null).optional(),
        });

        const { error, value } = schema.validate(req.body);
        if (error) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: error.details[0]?.message || error.message,
            });
        }

        const booking = await resBookingModel.findOne({ _id: value._id, isDeleted: false });
        if (!booking) {
            return res.status(404).json({
                status: 404,
                success: false,
                message: "Resource assignment not found",
            });
        }

        const resource = await resourceModel.findById(booking.resourceId);
        if (resource) {
            if ((!resource.totalQuantity || resource.totalQuantity === 0) && resource.capacity > 0) {
                resource.totalQuantity = resource.capacity;
                resource.availableQuantity = resource.capacity;
            }

            const qty = booking.quantity || 1;
            if (booking.returnStatus !== "returned" && value.returnStatus === "returned") {
                const maxCap = resource.totalQuantity || (resource.availableQuantity + qty);
                resource.availableQuantity = Math.min(maxCap, (resource.availableQuantity ?? 0) + qty);
                booking.returnedAt = new Date();
            } else if (booking.returnStatus === "returned" && value.returnStatus === "not_returned") {
                resource.availableQuantity = Math.max(0, (resource.availableQuantity ?? 0) - qty);
                booking.returnedAt = null;
            }

            resource.availabilityStatus = resource.availableQuantity > 0 ? "available" : "unavailable";
            resource.updatedAt = new Date();
            await resource.save();
        }

        booking.returnStatus = value.returnStatus;
        booking.bookingStatus = value.returnStatus;
        booking.returnRemarks = value.returnRemarks || "";
        booking.updatedAt = new Date();
        await booking.save();

        return res.status(200).json({
            status: 200,
            success: true,
            data: booking,
            message:
                value.returnStatus === "returned"
                    ? "Resource marked as returned and stock restored"
                    : "Resource marked as not returned",
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            status: 500,
            success: false,
            message: error.message,
        });
    }
};

module.exports={
    addResBooking,readAllResourcesBooking,readResBookingById,updateResBooking,deleteResBooking,assignResourceToEvent,markResourceReturn
}