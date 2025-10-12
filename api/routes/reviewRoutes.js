const express = require('express');
const router = express.Router();
const {
    borrowBook,
    returnBook,
    getAllLoans,
    getUserLoans
} = require('../controllers/loanControllers');

const { verifyToken, isAdmin } = require('../middleware/auth');

router.post('/borrow', verifyToken, borrowBook);
router.put('/:id/return', verifyToken, returnBook);
router.get('/user/:userId', verifyToken, getUserLoans);

router.get('/', verifyToken, isAdmin, getAllLoans);

module.exports = router;
