const express = require('express');
const {
    register,
    login,
    getAllUsers,
    getUserByID,
    profilePictureUpload
} = require('../controllers/userController');
const { verifyToken, isAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');
const router = express.Router();

router.post('/register', register);
router.post('/login', login);

router.get('/', verifyToken, getAllUsers);
router.get('/:id', verifyToken, getUserByID);
router.post('/:id/upload-profile-picture', verifyToken, upload.single('profile'), profilePictureUpload);

router.get("/profile", verifyToken, (req, res) => {
    res.json({ message: "Welcome, user!", user: req.user });
});

router.get("/admin", verifyToken, isAdmin, (req, res) => {
    res.json({ message: "Welcome, admin!" });
});

module.exports = router;
