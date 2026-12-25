const OpenAI = require("openai");

const Event = require("../events/eventModel");
const Notice = require("../notice/noticeModel");
const Complaint = require("../complaint/complaintModel");
const Resources = require("../resource/resourceModel");
const Competition = require("../competition/competitionModel");
const CompetitionReg = require("../compRegistration/compRegsModel");
const Certificate = require("../certificate/certificateModel");
const ResourceBooking = require("../resourceBooking/resBookingModel");
const User = require("../users/userModel");
const Room = require("../rooms/roomModel");


const openai = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1"
});

// const chatWithAI = async (req, res) => {
//     try {
//         const { message } = req.body;

//         if (!message || !message.trim()) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Please enter a message"
//             });
//         }

//         // Fetch events from MongoDB
//         const events = await Event.find({
//             isDeleted: false,
//             status: true
//         }).lean();

//         // Fetch notices from MongoDB
//         const notices = await Notice.find({
//             isDeleted: false,
//             status: true
//         }).lean();

//         // Prepare college data
//         const collegeData = {
//             events: events,
//             notices: notices
//         };

//         const response = await openai.chat.completions.create({
//             model: "openai/gpt-oss-20b",
//             messages: [
//                 {
//                     role: "system",
//                     content: `You are a Smart Campus AI Assistant.
//                     Answer student questions using the college data below.
//                     If information is not available, clearly say so.

//                     College Database:
//                     ${JSON.stringify(collegeData)}`
//                 },
//                 {
//                     role: "user",
//                     content: message
//                 }
//             ]
//         });

//         res.status(200).json({
//             success: true,
//             reply: response.choices[0].message.content
//         });

//     } catch (error) {
//         console.log("AI ERROR:", error.message);

//         res.status(500).json({
//             success: false,
//             message: "AI chatbot error",
//             error: error.message
//         });
//     }
// };
const chatWithAI = async (req, res) => {
    try {
        const { message } = req.body;

        if (!message || !message.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter a message"
            });
        }

        // Logged-in user details from JWT
        const userId = req.decoded.uid;
        const role = req.decoded.role;

        let collegeData = {};

        // Common public college information
        const events = await Event.find({
            isDeleted: false,
            status: true
        }).lean();

        const notices = await Notice.find({
            isDeleted: false,
            status: true
        }).lean();

        const resources = await Resources.find({
            isDeleted: false,
            status: "active"
        }).lean();

        const competitions = await Competition.find({
            isDeleted: false,
            status: true
        }).lean();

        collegeData = {
            events,
            notices,
            resources,
            competitions
        };

        // STUDENT DATA
        if (role === "student") {

            const complaints = await Complaint.find({
                userId,
                isDeleted: false
            }).lean();

            const registrations = await CompetitionReg.find({
                userId,
                isDeleted: false
            }).lean();

            const certificates = await Certificate.find({
                userId,
                isDeleted: false
            }).lean();

            const bookings = await ResourceBooking.find({
                userId,
                isDeleted: false
            }).lean();

            collegeData.personalData = {
                complaints,
                registrations,
                certificates,
                bookings
            };
        }

        // FACULTY DATA
        else if (role === "faculty") {

            const facultyCompetitions = await Competition.find({
                facultyId: userId,
                isDeleted: false
            }).select("_id").lean();

            const competitionIds = facultyCompetitions.map(
                item => item._id
            );

            const assignedComplaints = await Complaint.find({
                assignedTo: userId,
                isDeleted: false
            }).lean();

            const facultyBookings = await ResourceBooking.find({
                approvedBy: userId,
                isDeleted: false
            }).lean();

            const facultyRegistrations = await CompetitionReg.find({
                competitionId: { $in: competitionIds },
                isDeleted: false
            }).lean();

            const facultyRooms = await Room.find({
                competitionId: { $in: competitionIds },
                isDeleted: false
            }).lean();

            collegeData.facultyData = {
                assignedComplaints,
                facultyBookings,
                facultyRegistrations,
                facultyRooms
            };
        }

        // ADMIN DATA
        else if (role === "admin") {

            const [
                allComplaints,
                allRegistrations,
                allCertificates,
                allBookings,
                allRooms,
                allUsers
            ] = await Promise.all([

                Complaint.find({ isDeleted: false }).lean(),

                CompetitionReg.find({ isDeleted: false }).lean(),

                Certificate.find({ isDeleted: false }).lean(),

                ResourceBooking.find({ isDeleted: false }).lean(),

                Room.find({ isDeleted: false }).lean(),

                User.find({ isDeleted: false })
                    .select("name email role phone status")
                    .lean()
            ]);

            collegeData.adminData = {
                allComplaints,
                allRegistrations,
                allCertificates,
                allBookings,
                allRooms,
                allUsers
            };
        }

        else {
            return res.status(403).json({
                success: false,
                message: "Invalid user role"
            });
        }

        // Send data to AI
        const response = await openai.chat.completions.create({
            model: "openai/gpt-oss-20b",
            messages: [
                {
                    role: "system",
                    content: `
                    You are a Smart Campus AI Assistant.

                    User role: ${role}

                    Answer questions using only the provided college database.

                    Rules:
                    1. Never invent college information.
                    2. Students can only access their own personal data.
                    3. Faculty can only access their authorized information.
                    4. Admin can access management information.
                    5. If information is unavailable, clearly say so.

                    College Database:
                    ${JSON.stringify(collegeData)}
                    `
                },
                {
                    role: "user",
                    content: message
                }
            ]
        });

        res.status(200).json({
            success: true,
            reply: response.choices[0].message.content
        });

    } catch (error) {
        console.log("AI ERROR:", error);

        res.status(500).json({
            success: false,
            message: "AI chatbot error",
            error: error.message
        });
    }
};

module.exports = { chatWithAI };
