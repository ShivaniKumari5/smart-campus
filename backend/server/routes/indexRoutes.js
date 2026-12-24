const express = require('express');
const user = require('../api/users/userController');
const router = express.Router();
const multer = require('multer');
const event = require('../api/events/eventController');
const competition = require('../api/competition/competitionController');
const compReg = require('../api/compRegistration/comRegsController');
const resource = require('../api/resource/resourceController');
const resBooking = require('../api/resourceBooking/resBookingController');
const complaint = require('../api/complaint/complaintController');
const notice = require('../api/notice/noticeController');
const certificate = require('../api/certificate/certificateController');
const room = require('../api/rooms/roomController');
const tokenChecker = require('../middleware/tokenChecker');



console.log("========== CONTROLLER CHECK ==========");

const checks = {
    user,
    event,
    competition,
    compReg,
    resource,
    resBooking,
    complaint,
    notice,
    certificate,
    room
};

for (const [controllerName, controller] of Object.entries(checks)) {
    console.log(`\n${controllerName}:`);

    for (const [functionName, handler] of Object.entries(controller || {})) {
        console.log(
            functionName,
            "=>",
            typeof handler
        );
    }
}

// Multer Configuration
// disk strogae =server
// memory storage = temporaray storage
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });



router.post('/registerUser', upload.single('profileImage'), user.registerUser);
router.post('/login', user.loginUser);

// events and competitions can be seen without login (home / events page)
router.get('/readAllEvent', event.fecthAllEvent);
router.get('/readAllComp', competition.readAllCompetition);

// everything below needs a valid token
router.use(tokenChecker);
router.post('/addUser', upload.single('profileImage'), user.addUser);
router.get('/readAllUser', user.readAllUser);
router.post('/readUserById', user.readById);
router.post('/readOneUser', user.readOne);
router.post('/updateUser', upload.single('profileImage'), user.updateUser);
router.post('/deleteUser', user.deleteUserSoft);

router.post('/addEvent', event.addEvent);
router.post('/readEventById', event.readEventById);
router.post('/readOneEvent', event.fetchOne);
router.post('/updateEvent', event.updateEvent);
router.post('/deleteEvent', event.deleteEvent);
router.get('/readAllEvent', event.fecthAllEvent);

router.post('/addComp', competition.addCompetition);
router.post('/readCompById', competition.readCompById);
router.post('/updateComp', competition.updateComp);
router.post('/deleteComp', competition.deleteComp);
router.post('/readCompByFaculty', competition.readCompByFaculty);

router.post('/addReg', compReg.addCompReg);
router.get('/readAllReg', compReg.readAllRegistration);
router.post('/readRegById', compReg.readRegById);
router.post('/updateReg', compReg.updateRegistration);
router.post('/deleteReg', compReg.deleteRegistration);
router.post('/readRegByComp', compReg.readRegByComp);
router.post('/readRegByUser', compReg.readRegByUser);
router.post('/changeRegStatus', compReg.changeRegStatus);
router.post('/declareResult', compReg.declareResult);

router.post('/addresources', resource.addResource);
router.get('/readAllRes', resource.readAllRes);
router.post('/readResById', resource.readResById);
router.post('/updateRes', resource.updateRes);
router.post('/deleteRes', resource.deleteRes);
//<<<<<<< HEAD

// =======
//>>>>>>> eccdcd52ed481c11af1b017722fbf0a2b4d1ca81

router.post('/addResBooking', resBooking.addResBooking);
router.get('/readAllResBooking', resBooking.readAllResourcesBooking);
router.post('/readResBookingById', resBooking.readResBookingById);
router.post('/updateResBooking', resBooking.updateResBooking);
router.post('/deleteResBooking', resBooking.deleteResBooking);
//<<<<<<< HEAD
//router.post('/assignResource', resBooking.assignResourceToEvent);
//router.post('/markResourceReturn', resBooking.markResourceReturn);
//=======
router.post('/changeBookingStatus', resBooking.changeBookingStatus);
router.post('/readBookingByUser', resBooking.readBookingByUser);
// >>>>>>> eccdcd52ed481c11af1b017722fbf0a2b4d1ca81

router.post('/readComplaintByUser', complaint.readComplaintByUser);
router.post('/readComplaintByFaculty', complaint.readComplaintByFaculty);
router.post('/addComplaint', complaint.addComplaint);
router.get('/readAllComplaint', complaint.readAllComplaints);
router.post('/readComplaintById', complaint.readComplaintById);
router.post('/updateComplaint', complaint.updateComplaint);
router.post('/deleteComplaint', complaint.deleteComplaint);

router.post('/addNotice', notice.addNotice);
router.get('/readAllNotice', notice.readAllNotice);
router.post('/readNoticeById', notice.readNoticeById);
router.post('/updateNotice', notice.updateNotice);
router.post('/deleteNotice', notice.deleteNotice);

router.post('/addCertificate', certificate.addCertificate);
router.get('/readAllCertificate', certificate.readAllCertificate);
router.post('/readCertificateById', certificate.readCertificateById);
router.post('/updateCertificate', certificate.updateCertificate);
router.post('/deleteCertificate', certificate.deleteCertificate);

router.post('/addRoom', room.addRoom);
router.get('/readAllRoom', room.readAllRoom);
router.post('/readRoomById', room.readRoomById);
router.post('/updateRoom', room.updateRoom);
router.post('/deleteRoom', room.deleteRoom);

module.exports = router;