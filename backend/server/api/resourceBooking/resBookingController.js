// 
const Joi = require("joi");
const resBookingModel = require("../resourceBooking/resBookingModel");
const resourceModel = require("../resource/resourceModel");
const eventModel = require("../events/eventModel");

// Check whether another pending or approved booking overlaps.
const findConflict = async (
    resourceId,
    bookingDate,
    startTime,
    endTime,
    skipId,
    beforeId
) => {
    const dayStart = new Date(bookingDate);
    dayStart.setUTCHours(0, 0, 0, 0);

    const dayEnd = new Date(dayStart.getTime() + 24 * 60 * 60 * 1000);

    const query = {
        resourceId,
        isDeleted: false,
        bookingStatus: { $in: ["pending", "approved"] },
        bookingDate: { $gte: dayStart, $lt: dayEnd },
        startTime: { $lt: endTime },
        endTime: { $gt: startTime }
    };

    if (skipId) {
        query._id = { $ne: skipId };
    }

    if (beforeId) {
        query._id = { $lt: beforeId };
    }

    return await resBookingModel.findOne(query);
};

// Add resource booking
const addResBooking = async (req, res) => {
    try {
        const schema = Joi.object({
            resourceId: Joi.string().hex().length(24).required(),
            userId: Joi.string().hex().length(24).required(),
            purpose: Joi.string().required(),
            bookingDate: Joi.date().required(),
            bookingStatus: Joi.string(),
            approvedBy: Joi.string(),
            startTime: Joi.string()
                .pattern(/^([01]\d|2[0-3]):[0-5]\d$/)
                .required(),
            endTime: Joi.string()
                .pattern(/^([01]\d|2[0-3]):[0-5]\d$/)
                .required()
        });

        const { error } = schema.validate(req.body);

        if (error) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: error.message
            });
        }

        const {
            resourceId,
            userId,
            purpose,
            bookingDate,
            startTime,
            endTime
        } = req.body;

        if (startTime >= endTime) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "End time must be later than start time"
            });
        }

        const resource = await resourceModel.findById(resourceId);

        if (!resource || resource.availabilityStatus !== "available") {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Resource is not available"
            });
        }

        const clash = await findConflict(
            resourceId,
            bookingDate,
            startTime,
            endTime
        );

        if (clash) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "This resource is already requested for this time"
            });
        }

        const resObj = new resBookingModel({
            resourceId,
            userId,
            purpose,
            bookingDate,
            startTime,
            endTime
        });

        await resObj.save();

        const earlier = await findConflict(
            resourceId,
            bookingDate,
            startTime,
            endTime,
            null,
            resObj._id
        );

        if (earlier) {
            await resBookingModel.deleteOne({ _id: resObj._id });

            return res.status(400).json({
                status: 400,
                success: false,
                message: "This resource is already requested for this time"
            });
        }

        return res.status(200).json({
            status: 200,
            success: true,
            data: resObj,
            message: "Resource booked successfully"
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            status: 500,
            success: false,
            message: error.message
        });
    }
};

// Read all bookings
const readAllResourcesBooking = async (req, res) => {
    try {
        const resObj = await resBookingModel
            .find({ isDeleted: false })
            .populate("userId", "name")
            .populate(
                "resourceId",
                "name type totalQuantity availableQuantity capacity location"
            )
            .populate("eventId", "title venue eventDate startTime endTime")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            status: 200,
            success: true,
            data: resObj,
            message: "All resources booking fetched successfully"
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            status: 500,
            success: false,
            message: error.message
        });
    }
};

// Read booking by ID
const readResBookingById = async (req, res) => {
    try {
        const { _id } = req.body;

        if (!_id) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "_id is mandatory"
            });
        }

        const resObj = await resBookingModel.findById(_id);

        if (!resObj || resObj.isDeleted) {
            return res.status(404).json({
                status: 404,
                success: false,
                message: "Resource booking not found"
            });
        }

        return res.status(200).json({
            status: 200,
            success: true,
            data: resObj,
            message: "ResourceBooking fetched successfully"
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            status: 500,
            success: false,
            message: error.message
        });
    }
};

// Update booking
const updateResBooking = async (req, res) => {
    try {
        const { _id } = req.body;

        if (!_id) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "_id is mandatory"
            });
        }

        const resObj = await resBookingModel.findById(_id);

        if (!resObj || resObj.isDeleted) {
            return res.status(404).json({
                status: 404,
                success: false,
                message: "Resource booking not found"
            });
        }

        if (req.body.resourceId) resObj.resourceId = req.body.resourceId;
        if (req.body.userId) resObj.userId = req.body.userId;
        if (req.body.purpose) resObj.purpose = req.body.purpose;
        if (req.body.startTime) resObj.startTime = req.body.startTime;
        if (req.body.endTime) resObj.endTime = req.body.endTime;
        if (req.body.bookingStatus) resObj.bookingStatus = req.body.bookingStatus;
        if (req.body.approvedBy) resObj.approvedBy = req.body.approvedBy;
        if (req.body.bookingDate) resObj.bookingDate = req.body.bookingDate;

        await resObj.save();

        return res.status(200).json({
            status: 200,
            success: true,
            data: resObj,
            message: "ResourceBooking updated successfully"
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            status: 500,
            success: false,
            message: error.message
        });
    }
};

// Delete booking
const deleteResBooking = async (req, res) => {
    try {
        const { _id } = req.body;

        if (!_id) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "_id is mandatory"
            });
        }

        const resObj = await resBookingModel.findByIdAndUpdate(
            _id,
            { isDeleted: true },
            { new: true }
        );

        if (!resObj) {
            return res.status(404).json({
                status: 404,
                success: false,
                message: "Resource booking not found"
            });
        }

        if (resObj.bookingStatus === "approved") {
            await resourceModel.findByIdAndUpdate(
                resObj.resourceId,
                { availabilityStatus: "available" }
            );
        }

        return res.status(200).json({
            status: 200,
            success: true,
            data: resObj,
            message: "Resource booking deleted successfully"
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            status: 500,
            success: false,
            message: error.message
        });
    }
};

// Change booking status
const changeBookingStatus = async (req, res) => {
    try {
        const { _id, status, approvedBy } = req.body;

        if (!_id || !["approved", "rejected", "completed"].includes(status)) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "_id and valid status are mandatory"
            });
        }

        const booking = await resBookingModel.findById(_id);

        if (!booking || booking.isDeleted) {
            return res.status(404).json({
                status: 404,
                success: false,
                message: "Booking not found"
            });
        }

        const resource = await resourceModel.findById(booking.resourceId);

        if (status === "approved") {
            if (!resource || resource.availabilityStatus !== "available") {
                return res.status(400).json({
                    status: 400,
                    success: false,
                    message: "Resource is not available"
                });
            }

            const approvedClash = await findConflict(
                booking.resourceId,
                booking.bookingDate,
                booking.startTime,
                booking.endTime,
                booking._id
            );

            if (approvedClash) {
                return res.status(400).json({
                    status: 400,
                    success: false,
                    message: "Another request is already active for this time"
                });
            }

            resource.availabilityStatus = "not available";
            await resource.save();

            booking.approvedBy = approvedBy || "";

        } else if (resource) {
            resource.availabilityStatus = "available";
            await resource.save();
        }

        booking.bookingStatus = status;
        await booking.save();

        return res.status(200).json({
            status: 200,
            success: true,
            data: booking,
            message: "Booking " + status + " successfully"
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            status: 500,
            success: false,
            message: error.message
        });
    }
};

// Read bookings of one user
const readBookingByUser = async (req, res) => {
    try {
        const { userId } = req.body;

        if (!userId) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "userId is mandatory"
            });
        }

        const resObj = await resBookingModel
            .find({ userId, isDeleted: false })
            .populate("resourceId", "name");

        return res.status(200).json({
            status: 200,
            success: true,
            data: resObj,
            message: "My bookings fetched successfully"
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            status: 500,
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    addResBooking,
    readAllResourcesBooking,
    readResBookingById,
    updateResBooking,
    deleteResBooking,
    changeBookingStatus,
    readBookingByUser
};
