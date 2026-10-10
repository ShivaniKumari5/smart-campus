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


module.exports = router;