const userModel = require('../users/userModel');
const Joi = require('joi');
const bcrypt = require("bcrypt");
require("dotenv").config();
const jwt = require("jsonwebtoken");
const cloudinary = require('../../config/cloudinary');
// const mail = require('../../config/mail')

const salt = Number(process.env.SALT || 10);
const KEY = process.env.JWT_KEY || "project1"

//create
const addUser = async (req, res) => {
    try {
        const { name, email, password, role, phone, address } = req.body;
        const schema = Joi.object({
            name: Joi.string().min(2).max(20).required(),
            email: Joi.string().email().required(),
            password: Joi.string().min(8).required().messages({ "string.min": "Password must be at least 8 characters" }),
            role: Joi.string().required(),
            phone: Joi.number().required(),
            address: Joi.string().allow("")

        })
        const { error, value } = schema.validate(req.body);
        if (error) {
            console.log(error);
            return res.status(400).json({
                status: 400,
                success: false,
                message: error.details
            })
        }
        // same email can not be used twice
        const oldUser = await userModel.findOne({ email: req.body.email, isDeleted: false });
        if (oldUser) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Email already exists"
            })
        }
        const userObj = new userModel();

        if (req.file && req.file.buffer) {
            let url = await cloudinary.uploadFileFun(req.file.buffer, Date.now());

            if (url) {
                userObj.profileImageUrl = url;
            }
        }
        const hash = bcrypt.hashSync(req.body.password, salt);

        userObj.name = req.body.name;
        userObj.email = req.body.email;
        userObj.password = hash;
        userObj.role = req.body.role;
        userObj.phone = req.body.phone;
        userObj.address = req.body.address || "";

        await userObj.save();

        // let data = {
        //     to:userObj.email,
        //     subject:"Welcome to Study Group",
        //     html:`<h1>Welcome here ..${userObj.name}..............................<h1>`
        // }
        // const mailResult = await mail.mymailFun(data,{});
        res.status(200).json({
            status: 200,
            success: true,
            data: userObj,
            message: "User Added Successfully"
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            status: 500,
            success: false,
            message: error.message
        })
    }
}
//read
// read All
const readAllUser = async (req, res) => {
    try {

        const allUser = await userModel.find({ isDeleted: false });
        res.status(200).json({
            status: 200,
            success: true,
            data: allUser,
            message: "Data fetch successfully"
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            status: 500,
            success: false,
            message: error.details
        })

    }

}
// read one
const readOne = async (req, res) => {
    try {
        const { email } = req.body;
        const schema = Joi.object({
            email: Joi.string().email().required()
        });
        const { error, value } = schema.validate(req.body);


        const singleUser = await userModel.findOne({ email: req.body.email, isDeleted: false });
        res.status(200).json({
            status: 200,
            success: true,
            data: singleUser,
            message: "User Fetched successfully"
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            status: 500,
            success: false,
            message: error.details
        })


    }
}
// read by id
const readById = async (req, res) => {
    try {
        const { _id } = req.body;
        if (!_id) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "_id is mandatory"
            })
        }

        const user = await userModel.findById(_id).select("-password");
        return res.status(200).json({
            status: 200,
            success: true,
            data: user,
            message: "user fetched successfully"
        })

    } catch (error) {
        res.status(500).json({
            status: 500,
            success: false,
            message: error.details
        })
    }
}

//update
const updateUser = async (req, res) => {
    try {
        const { _id } = req.body;
        if (!_id) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "_id is mandatory"
            })
        }
        const userObj = await userModel.findOne({ _id: _id });
        if (!userObj) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "user not found"
            })
        } else {
            if (req.body.name) {
                userObj.name = req.body.name;
            }
            if (req.body.email) {
                userObj.email = req.body.email;
            }
            if (req.body.role) {
                userObj.role = req.body.role;
            }
            // if (req.body.password) {

            //     const hash = bcrypt.hashSync(req.body.password, salt);
            //     userObj.password = hash;
            // }
            if (req.body.password) {
                const hash = bcrypt.hashSync(req.body.password, salt);
                userObj.password = hash;
            }
            if (req.body.phone) {
                userObj.phone = req.body.phone;
            }
            if (req.body.address) {
                userObj.address = req.body.address;
            }
            // new profile image (optional)
            if (req.file && req.file.buffer) {
                let url = await cloudinary.uploadFileFun(req.file.buffer, Date.now());
                if (url) {
                    userObj.profileImageUrl = url;
                }
            }
            if (req.body.status) {
                userObj.status = req.body.status;
            }
            if (req.body.updatedAt) {
                userObj.updatedAt = req.body.updatedAt;
            }

            await userObj.save();
        }
        res.status(200).json({
            status: 200,
            success: true,
            data: { name: userObj.name, email: userObj.email, phone: userObj.phone, address: userObj.address, profileImageUrl: userObj.profileImageUrl },
            message: "User updated successfully"
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            status: 500,
            success: false,
            message: error.message
        })

    }
}

// soft delete
const deleteUserSoft = async (req, res) => {
    try {
        const { _id } = req.body;
        if (!_id) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "_id is mandatory"
            })
        }
        const userObj = await userModel.findByIdAndUpdate(_id, { isDeleted: true });
        if (!userObj) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "user not found"
            })
        } else {
            return res.status(200).json({
                status: 200,
                success: true,
                data: userObj,
                message: "user deleted successfully"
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

// register
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const schema = Joi.object({
            name: Joi.string().min(2).max(20).required(),
            email: Joi.string().email().required(),
            password: Joi.string().min(8).required().messages({ "string.min": "Password must be at least 8 characters" }),
            phone: Joi.number().required(),
            address: Joi.string().required(),
        })
        // const { error, value } = schema.validate(req.body);
        const { error, value } = schema.validate(req.body, {
    allowUnknown: true
});
        if (error) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: error.details[0].message
            })
        }

        // check user already exist or not => if exist return res taht user already exist
        //  if not exist then register  new usser
        const userObj = await userModel.findOne({ email: email });
        if (userObj) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "User already exist"
            })
        }
        // create new user nad register it
        else {
            const newUser = new userModel();
            if (req.file && req.file.buffer) {
                let url = await cloudinary.uploadFileFun(req.file.buffer, Date.now());

                if (url) {
                    newUser.profileImageUrl = url;
                }
            }


            const hash = bcrypt.hashSync(password, salt);

            newUser.email = email;
            newUser.password = hash;
            newUser.name = name;
            newUser.role = "student";
            newUser.phone = req.body.phone;
            newUser.address = req.body.address;

            await newUser.save();

            delete newUser.password;

            return res.status(200).json({
                status: 200,
                success: true,
                data: newUser,
                message: "User registered Successfully"
            })
        }

    } catch (error) {
console.error("REGISTER ERROR:", error);
    console.error("ERROR MESSAGE:", error.message);
    console.error("ERROR STACK:", error.stack);

    return res.status(500).json({
        status: 500,
        success: false,
        message: error.message || "Registration failed"
    });
    }
}
// login
const loginUser = async (req, res) => {
    const { email, password } = req.body;

    const schema = Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().min(8).required()
    })
    const { error, value } = schema.validate(req.body);

    if (error) {
        return res.status(400).json({
            status: 400,
            success: false,
            message: error.details
        });
    }
    // check user is exist or not

    const user = await userModel.findOne({ email: email });

    if (!user) {
        return res.status(400).json({
            status: 400,
            success: false,
            message: "user does not exist"
        })
    }
    else {
        // user exist now now compare password

        const isPasswordValid = await bcrypt.compare(password, user.password);
        delete user.password;

        if (!isPasswordValid) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Invalid password"
            });
        }
        // Validate role
        if (!["admin", "faculty", "student"].includes(user.role)) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Invalid user role"
            });
        }
        else {
            let data = {
                name: user.name,
                email: user.email,
                uid: user._id,
                role: user.role
            }
            // token generate

            const token = jwt.sign(data, KEY, { expiresIn: "1d" });
            return res.status(200).json({
                status: 200,
                success: true,
                data: data,
                token: token,
                message: "Login successfully"
            })
        }
    }
}



module.exports = {
    addUser, readAllUser, readOne, readById, updateUser, deleteUserSoft, registerUser, loginUser
}