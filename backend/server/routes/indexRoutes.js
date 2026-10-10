const express=require('express');
const user = require('../api/users/userController');
const router =express.Router();
const multer  =require('multer');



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
router.post('/deleteUser',user.deleteUserSoft)


module.exports = router;