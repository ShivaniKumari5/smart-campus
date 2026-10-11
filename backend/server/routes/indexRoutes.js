const express=require('express');
const user = require('../api/users/userController');
const router =express.Router();
const multer  =require('multer');
const event = require('../api/events/eventController');
const competition= require('../api/competition/competitionController');
const registration=require('../api/compRegistration/comRegsController');



// Multer Configuration
// disk strogae =server
// memory storage = temporaray storage
const storage = multer.memoryStorage();
const upload = multer({storage: storage});

router.post('/registerUser',upload.single('profileImage'),user.registerUser);
router.post('/login',user.loginUser);
router.post('/addUser',upload.single('profileImage'),user.addUser);
router.get('/readAllUser' ,user.readAllUser);
router.post('/readUserById',user.readById);
router.post('/readOneUser',user.readOne);
router.post('/updateUser',user.updateUser);
router.post('/deleteUser',user.deleteUserSoft);

router.post('/addEvent',event.addEvent);
router.get('/readAllEvent',event.fecthAllEvent);
router.post('/readEventById',event.readEventById);
router.post('/readOneEvent',event.fetchOne);
router.post('/updateEvent',event.updateEvent);
router.post('/deleteEvent',event.deleteEvent);

router.post('/addComp',competition.addCompetition);
router.get('/readAllComp',competition.readAllCompetition);
router.post('/readCompById',competition.readCompById);
router.post('/updateComp',competition.updateComp);
router.post('/deleteComp',competition.deleteComp);

router.post('/addReg',registration.addCompReg);
router.get('/readAllReg',registration.readAllRegistration);
router.post('/readRegById',registration.readRegById);
router.post('/updateReg',registration.updateRegistration);
router.post('/deleteReg',registration.deleteRegistration);


module.exports = router;