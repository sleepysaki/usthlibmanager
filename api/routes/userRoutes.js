const express = require('express');
const { register,login,getAllUsers,getUserByID,profilePictureUpload } = require('../controllers/userController');
const auth = require('../middleware/auth');
const router = express.Router();
const upload = require('../middleware/upload')
const { verifyToken, isAdmin } = require("../middleware/auth");

router.post('/register',register);
router.post('/login',login);
router.get('/',auth,getAllUsers);
router.get('/:id',auth,getUserByID);
router.post('/:id/upload-profile-picture',upload.single('profile'), profilePictureUpload);

router.get("/profile", verifyToken, (req, res) => {
    res.json({ message: "Welcome, user!", user: req.user });
});

router.get("/admin", verifyToken, isAdmin, (req, res) => {
    res.json({ message: "Welcome, admin!" });
});

module.exports = router;