const Joi = require("joi");
 const resBookingModel = require('../resourceBooking/resBookingModel');// compRegsModel =>filename

//create
const resourceModel = require('../resource/resourceModel');

// is the same resource already requested (pending) or approved for the same date and an overlapping time?
// beforeId: only look at bookings created earlier than this one (used after saving)
const findConflict = async (resourceId, bookingDate, startTime, endTime, skipId, beforeId) => {
    const dayStart = new Date(bookingDate);
    dayStart.setUTCHours(0, 0, 0, 0);
    const dayEnd = new Date(dayStart.getTime() + 24 * 60 * 60 * 1000);
    const query = {
        resourceId: resourceId,
        isDeleted: false,
        bookingStatus: { $in: ["pending", "approved"] },
        bookingDate: { $gte: dayStart, $lt: dayEnd },
        startTime: { $lt: endTime },   // times are "HH:MM", so text compare works
        endTime: { $gt: startTime }
    };
    if (skipId) {
        query._id = { $ne: skipId };
    }
    if (beforeId) {
        query._id = { $lt: beforeId };
    }
    return await resBookingModel.findOne(query);
}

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

        // only an available resource can be requested
        const resource = await resourceModel.findById(req.body.resourceId);
        if (!resource || resource.availabilityStatus !== "available") {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Resource is not available"
            })
        }

        // someone else already asked for this resource at this time
        const clash = await findConflict(req.body.resourceId, req.body.bookingDate, req.body.startTime, req.body.endTime);
        if (clash) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "This resource is already requested by someone else for this time"
            })
        }

        const resObj = new resBookingModel();
        resObj.resourceId = req.body.resourceId;
        resObj.userId = req.body.userId;
        resObj.purpose = req.body.purpose;
        resObj.bookingDate = req.body.bookingDate;
        resObj.startTime = req.body.startTime;
        resObj.endTime = req.body.endTime;

        await resObj.save();

        // two requests can arrive at the same moment: the one created later is removed
        const earlier = await findConflict(resObj.resourceId, resObj.bookingDate, resObj.startTime, resObj.endTime, null, resObj._id);
        if (earlier) {
            await resBookingModel.deleteOne({ _id: resObj._id });
            return res.status(400).json({
                status: 400,
                success: false,
                message: "This resource is already requested by someone else for this time"
            })
        }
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
        // if an approved booking is removed, resource becomes available again
        if (resObj && resObj.bookingStatus === "approved") {
            await resourceModel.findByIdAndUpdate(resObj.resourceId, { availabilityStatus: "available" });
        }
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

//admin changes booking status (body: _id, status = approved / rejected / completed, approvedBy)
const changeBookingStatus = async (req, res) => {
    try {
        const { _id, status, approvedBy } = req.body;
        if (!_id || !["approved", "rejected", "completed"].includes(status)) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "_id and status (approved/rejected/completed) are mandatory"
            })
        }
        const booking = await resBookingModel.findById(_id);
        if (!booking) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Booking not found"
            })
        }
        const resource = await resourceModel.findById(booking.resourceId);
        if (status === "approved") {
            // one resource can not be approved for two requests at the same time
            if (!resource || resource.availabilityStatus !== "available") {
                return res.status(400).json({
                    status: 400,
                    success: false,
                    message: "Resource is not available"
                })
            }
            const approvedClash = await resBookingModel.findOne({
                _id: { $ne: booking._id },
                resourceId: booking.resourceId,
                isDeleted: false,
                bookingStatus: "approved",
                bookingDate: booking.bookingDate,
                startTime: { $lt: booking.endTime },
                endTime: { $gt: booking.startTime }
            });
            if (approvedClash) {
                return res.status(400).json({
                    status: 400,
                    success: false,
                    message: "Another request is already approved for this time"
                })
            }
            resource.availabilityStatus = "not available";
            await resource.save();
            booking.approvedBy = approvedBy || "";
        } else if (resource) {
            // rejected or completed: resource is free again
            resource.availabilityStatus = "available";
            await resource.save();
        }
        booking.bookingStatus = status;
        await booking.save();
        return res.status(200).json({
            status: 200,
            success: true,
            data: booking,
            message: "Booking " + status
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

//read bookings of one teacher (body: userId)
const readBookingByUser = async (req, res) => {
    try {
        const { userId } = req.body;
        if (!userId) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "userId is mandatory"
            })
        }
        const resObj = await resBookingModel.find({ userId: userId, isDeleted: false })
            .populate("resourceId", "name");
        return res.status(200).json({
            status: 200,
            success: true,
            data: resObj,
            message: "My bookings fetched successfully"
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

module.exports = {addResBooking,readAllResourcesBooking,readResBookingById,updateResBooking,deleteResBooking,changeBookingStatus,readBookingByUser}
