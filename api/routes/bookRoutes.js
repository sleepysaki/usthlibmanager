const express = require('express');
const router = express.Router();
const {
    getAllBooks,
    getByID,
    createBook,
    editBook,
    deleteBook,
    uploadBookCover
} = require('../controllers/booksControllers');
const { verifyToken } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', getAllBooks);
router.get('/:id', getByID);
router.post('/', verifyToken, createBook);
router.put('/:id', verifyToken, editBook);
router.delete('/:id', verifyToken, deleteBook);
router.post('/:id/upload-cover', verifyToken, upload.single('cover'), uploadBookCover);

router.post("/upload-cover", upload.single("cover"), (req, res) => {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });
    res.status(200).json({ message: "File uploaded successfully!", file: req.file });
});

router.post("/upload-attachments", upload.array("attachments", 5), (req, res) => {
    res.status(200).json({ message: "Multiple files uploaded successfully!", files: req.files });
});

module.exports = router;
