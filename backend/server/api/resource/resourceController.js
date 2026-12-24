// const Joi = require('joi');
// const resourceModel = require('../resource/resourceModel');

// //create
// const addResource = async (req, res) => {
//     try {
//         const { name, type, location, capacity, totalQuantity, availabilityStatus, description, status } = req.body;
//         const schema = Joi.object({
//             name: Joi.string().required(),
//             type: Joi.string().required(),
//             description: Joi.string().allow("").optional(),
//             location: Joi.string().required(),
// // <<<<<<< HEAD
//             capacity: Joi.number().min(0).optional(),
//             totalQuantity: Joi.number().min(1).optional(),
//             availabilityStatus: Joi.string().optional(),
//             status: Joi.string().optional(),
// // =======
//             capacity: Joi.number().required(),
//             availabilityStatus: Joi.string(),
// // >>>>>>> eccdcd52ed481c11af1b017722fbf0a2b4d1ca81
// //         })
//         const { error, value } = schema.validate(req.body);
//         if (error) {
//             return res.status(400).json({
//                 status: 400,
//                 success: false,
//                 message: error.message
//             })
//         }

//         const qty = Number(req.body.totalQuantity ?? req.body.capacity ?? 0);
//         const resObj = new resourceModel();
//         resObj.name = req.body.name;
//         resObj.type = req.body.type;
//         resObj.description = req.body.description || "";
//         resObj.location = req.body.location;
// // <<<<<<< HEAD
//         resObj.availabilityStatus = req.body.availabilityStatus || (qty > 0 ? "available" : "unavailable");
//         resObj.capacity = qty;
//         resObj.totalQuantity = qty;
//         resObj.availableQuantity = qty;
//         resObj.status = req.body.status || "active";
// // =======
//         resObj.availabilityStatus = req.body.availabilityStatus || "available";
//         resObj.capacity = req.body.capacity;
//         resObj.status = req.body.status;
//         //>>>>>> eccdcd52ed481c11af1b017722fbf0a2b4d1ca81

//         await resObj.save();
//         return res.status(200).json({
//             status: 200,
//             success: true,
//             data: resObj,
//             message: "Resource created successfully"
//         })

//     } catch (error) {
//         console.log(error);
//         return res.status(500).json({
//             status: 500,
//             success: false,
//             message: error.message
//         })

//     }
// }
// //read All
// const readAllRes = async (req, res) => {
//     try {
//         const resObj = await resourceModel.find({ isDeleted: false });
//         return res.status(200).json({
//             status: 200,
//             success: true,
//             data: resObj,
//             message: "Resources fetched successfully"
//         })

//     } catch (error) {
//         console.log(error);
//         return res.status(500).json({
//             status: 500,
//             success: false,
//             message: error.details
//         })

//     }
// }
// //readById
// const readResById = async (req, res) => {
//     try{
//         const { _id } = req.body;
//     if (!_id) {
//         return res.status(400).json({
//             status: 400,
//             success: false,
//             message: "_id is mandatory"
//         })
//     }
//     const resObj = await resourceModel.findById(_id);
//     res.status(200).json({
//         status: 200,
//         succes: true,
//         data: resObj,
//         message: "Resource fetched successfully"
//     })
//     }catch(error){
//         console.log(error);
//         return res.status(500).json({
//             status: 500,
//             success: false,
//             message: error.details
//         })
//     }
// }
// //update
// const updateRes = async(req,res)=>{
//     try{
//         const { _id } = req.body;
//         if (!_id) {
//         return res.status(400).json({
//             status: 400,
//             success: false,
//             message: "_id is mandatory"
//         })
//     }
//     const resObj = await resourceModel.findById(_id);
//     if(!resObj){
//         return res.status(400).json({
//             status:400,
//             success:false,
//             message:"Resource not found"
//         })
//     }else{
//         if (req.body.location) {
//                 resObj.location = req.body.location
//             }
//             if (req.body.description) {
//                 resObj.description = req.body.description
//             }
//             if (req.body.type) {
//                 resObj.type = req.body.type
//             }
//             if (req.body.status) {
//                 resObj.status = req.body.status
//             }
//              if (req.body.capacity !== undefined) {
//                 resObj.capacity = Number(req.body.capacity);
//             }
//             if (req.body.totalQuantity !== undefined) {
//                 const newTotal = Number(req.body.totalQuantity);
//                 const oldTotal = resObj.totalQuantity || resObj.capacity || 0;
//                 const diff = newTotal - oldTotal;
//                 resObj.totalQuantity = newTotal;
//                 resObj.capacity = newTotal;
//                 resObj.availableQuantity = Math.max(0, (resObj.availableQuantity ?? oldTotal) + diff);
//             }
//             if (req.body.availableQuantity !== undefined) {
//                 resObj.availableQuantity = Number(req.body.availableQuantity);
//             }
//             if (req.body.availabilityStatus) {
//                 resObj.availabilityStatus = req.body.availabilityStatus
//             }
//              if (req.body.name) {
//                 resObj.name = req.body.name
//             }
            
//     }
//     await resObj.save();
//     return res.status(200).json({
//         status:200,
//         success:true,
//         data:resObj,
//         message:"Resources updated  successfully"
//     })


//     }catch(error){
//         console.log(error);
//         return res.status(500).json({
//             status: 500,
//             success: false,
//             message: error.message
//         })
//     }
// }
// //delete
// const deleteRes = async(req,res)=>{
//     try{
//         const {_id}= req.body;
//         if(!_id){
//             return res.status(400).json({
//                 status: 400,
//                 success: false,
//                 message: "_id is mandatory"
//             })
//         }
//         const resObj = await resourceModel.findByIdAndUpdate(_id,{isDeleted:true});
//         if (!resObj) {
//             res.status(400).json({
//                 status: 400,
//                 success: false,
//                 message: "Resource not found"
//             })
//         } else {
//             res.status(200).json({
//                 status: 200,
//                 success: true,
//                 data: resObj,
//                 message: "Resources deleted successfully"
//             })
//         }

//     }catch(error){
//         console.log(error);
//         return res.status(500).json({
//             status: 500,
//             success: false,
//             message: error.message
//         })
//     }
// }
// module.exports ={addResource,readAllRes,readResById,updateRes,deleteRes}

const Joi = require("joi");
const resourceModel = require("../resource/resourceModel");

// Create resource
const addResource = async (req, res) => {
    try {
        const schema = Joi.object({
            name: Joi.string().required(),
            type: Joi.string().required(),
            description: Joi.string().allow("").optional(),
            location: Joi.string().required(),
            capacity: Joi.number().min(0).optional(),
            totalQuantity: Joi.number().integer().min(1).optional(),
            availabilityStatus: Joi.string().optional(),
            status: Joi.string().optional()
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
            name,
            type,
            location,
            description,
            capacity,
            totalQuantity,
            availabilityStatus,
            status
        } = req.body;

        const qty = Number(totalQuantity ?? capacity ?? 0);

        if (!Number.isInteger(qty) || qty < 0) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Resource quantity must be a non-negative integer"
            });
        }

        const resObj = new resourceModel();

        resObj.name = name;
        resObj.type = type;
        resObj.description = description || "";
        resObj.location = location;

        resObj.capacity = qty;
        resObj.totalQuantity = qty;
        resObj.availableQuantity = qty;

        resObj.availabilityStatus =
            availabilityStatus || (qty > 0 ? "available" : "unavailable");

        resObj.status = status || "active";

        await resObj.save();

        return res.status(200).json({
            status: 200,
            success: true,
            data: resObj,
            message: "Resource created successfully"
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

// Read all resources
const readAllRes = async (req, res) => {
    try {
        const resObj = await resourceModel.find({ isDeleted: false });

        return res.status(200).json({
            status: 200,
            success: true,
            data: resObj,
            message: "Resources fetched successfully"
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

// Read resource by ID
const readResById = async (req, res) => {
    try {
        const { _id } = req.body;

        if (!_id) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "_id is mandatory"
            });
        }

        const resObj = await resourceModel.findOne({
            _id,
            isDeleted: false
        });

        if (!resObj) {
            return res.status(404).json({
                status: 404,
                success: false,
                message: "Resource not found"
            });
        }

        return res.status(200).json({
            status: 200,
            success: true,
            data: resObj,
            message: "Resource fetched successfully"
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

// Update resource
const updateRes = async (req, res) => {
    try {
        const { _id } = req.body;

        if (!_id) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "_id is mandatory"
            });
        }

        const resObj = await resourceModel.findOne({
            _id,
            isDeleted: false
        });

        if (!resObj) {
            return res.status(404).json({
                status: 404,
                success: false,
                message: "Resource not found"
            });
        }

        if (req.body.name !== undefined) {
            resObj.name = req.body.name;
        }

        if (req.body.type !== undefined) {
            resObj.type = req.body.type;
        }

        if (req.body.location !== undefined) {
            resObj.location = req.body.location;
        }

        if (req.body.description !== undefined) {
            resObj.description = req.body.description;
        }

        if (req.body.status !== undefined) {
            resObj.status = req.body.status;
        }

        // Update total quantity while preserving existing allocations.
        if (req.body.totalQuantity !== undefined ||
            req.body.capacity !== undefined) {

            const newTotal = Number(
                req.body.totalQuantity ?? req.body.capacity
            );

            if (!Number.isInteger(newTotal) || newTotal < 0) {
                return res.status(400).json({
                    status: 400,
                    success: false,
                    message: "Quantity must be a non-negative integer"
                });
            }

            const oldTotal = Number(
                resObj.totalQuantity ?? resObj.capacity ?? 0
            );

            const oldAvailable = Number(
                resObj.availableQuantity ?? oldTotal
            );

            const allocated = oldTotal - oldAvailable;

            if (newTotal < allocated) {
                return res.status(400).json({
                    status: 400,
                    success: false,
                    message: "Total quantity cannot be less than allocated quantity"
                });
            }

            resObj.totalQuantity = newTotal;
            resObj.capacity = newTotal;
            resObj.availableQuantity = newTotal - allocated;
        }

        // Do not allow arbitrary availableQuantity updates here.
        // It should be managed by booking/return operations.

        if (req.body.availabilityStatus !== undefined) {
            resObj.availabilityStatus = req.body.availabilityStatus;
        } else {
            resObj.availabilityStatus =
                resObj.availableQuantity > 0 ? "available" : "unavailable";
        }

        await resObj.save();

        return res.status(200).json({
            status: 200,
            success: true,
            data: resObj,
            message: "Resource updated successfully"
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

// Delete resource (soft delete)
const deleteRes = async (req, res) => {
    try {
        const { _id } = req.body;

        if (!_id) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "_id is mandatory"
            });
        }

        const resObj = await resourceModel.findOneAndUpdate(
            { _id, isDeleted: false },
            { isDeleted: true },
            { new: true }
        );

        if (!resObj) {
            return res.status(404).json({
                status: 404,
                success: false,
                message: "Resource not found"
            });
        }

        return res.status(200).json({
            status: 200,
            success: true,
            data: resObj,
            message: "Resource deleted successfully"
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
    addResource,
    readAllRes,
    readResById,
    updateRes,
    deleteRes
};
