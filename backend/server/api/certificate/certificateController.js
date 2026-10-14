const Joi = require("joi");
const certificateModel = require('../certificate/certificateModel');

//create
const addCertificate = async (req, res) => {
    try {

        const { userId, title, certificateType, eventId, competitionId, certificateNumber, issueDate, issuedBy, certificateUrl, status } = req.body;
        const schema = Joi.object({
            userId: Joi.string().hex().length(24).required(),
            title: Joi.string().min(10).max(25).required(),
            certificateType: Joi.string().required(),
            eventId: Joi.string().hex().length(24).required(),
            competitionId: Joi.string().hex().length(24).required(),
            certificateNumber: Joi.number().required(),
            issueDate: Joi.date().required(),
            issuedBy: Joi.string().required(),
            certificateUrl: Joi.string().required(),
            status: Joi.string().required()

        })
        const { error, value } = schema.validate(req.body);
        if (error) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: error.message
            })
        }

        const certificateObj = new certificateModel();
        certificateObj.title = req.body.title;
        certificateObj.userId = req.body.userId;
        certificateObj.competitionId = req.body.competitionId;
        certificateObj.eventId = req.body.eventId;
        certificateObj.certificateType = req.body.certificateType;
        certificateObj.certificateNumber = req.body.certificateNumber;
        certificateObj.certificateUrl = req.body.certificateUrl;
        certificateObj.issueDate = req.body.issueDate;
        certificateObj.issuedBy = req.body.issuedBy;
        certificateObj.status = req.body.status;

        await certificateObj.save();
        return res.status(200).json({
            status: 200,
            success: true,
            data: certificateObj,
            message: "Certificate created  successfully"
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
const readAllCertificate = async (req, res) => {
    try {
        const certificateObj = await certificateModel.find({ isDeleted: false });
        return res.status(200).json({
            status: 200,
            success: true,
            data: certificateObj,
            message: "All certificate fetched successfully"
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
const readCertificateById = async (req, res) => {
    try {
        const { _id } = req.body;
        if (!_id) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "_id is mandatory"
            })
        }
        const certificateObj = await certificateModel.findById(_id);
        res.status(200).json({
            status: 200,
            succes: true,
            data: certificateObj,
            message: "Certificate fetched successfully"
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
const updateCertificate = async (req, res) => {
    try {
        const { _id } = req.body;
        if (!_id) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "_id is mandatory"
            })
        }
        const certificateObj = await certificateModel.findById(_id);
        if (!certificateObj) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Certificate not found"
            })
        } else {
            if (req.body.title) {
                certificateObj.title = req.body.title
            }
            if (req.body.userId) {
                certificateObj.userId = req.body.userId
            }
            if (req.body.eventId) {
                certificateObj.eventId = req.body.eventId
            }
            if (req.body.competitionId) {
                certificateObj.competitionId = req.body.competitionId
            }
            if (req.body.certificateType) {
                certificateObj.certificateType = req.body.certificateType
            }
            if (req.body.certificateNumber) {
                certificateObj.certificateNumber = req.body.certificateNumber
            }
            if (req.body.certificateUrl) {
                certificateObj.certificateUrl = req.body.certificateUrl
            }
            if (req.body.issuedBy) {
                certificateObj.issuedBy = req.body.issuedBy
            }
            if (req.body.issueDate) {
                certificateObj.issueDate = req.body.issueDate
            }
            if (req.body.status) {
                certificateObj.status = req.body.status
            }

        }
        await certificateObj.save();
        return res.status(200).json({
            status: 200,
            success: true,
            data: certificateObj,
            message: "Certificate updated  successfully"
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
const deleteCertificate = async (req, res) => {
    try {
        const { _id } = req.body;
        if (!_id) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "_id is mandatory"
            })
        }
        const certificateObj = await certificateModel.findByIdAndUpdate(_id, { isDeleted: true });
        if (!certificateObj) {
            res.status(400).json({
                status: 400,
                success: false,
                message: "Certificate not found"
            })
        } else {
            res.status(200).json({
                status: 200,
                success: true,
                data: certificateObj,
                message: "Certificate  deleted successfully"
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
    addCertificate, readAllCertificate, readCertificateById, updateCertificate, deleteCertificate
}