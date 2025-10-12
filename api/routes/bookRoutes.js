const express = require('express');
const router = express.Router();
const {getAllBooks,getByID,createBook,editBook,deleteBook, uploadBookCover} = require('../controllers/booksControllers');
const upload = require('../middleware/upload');
const auth = require('../middleware/auth');

router.get('/',getAllBooks)
router.get('/:id',getByID);
router.post('/',auth,createBook);
router.put('/:id',auth,editBook);
router.delete("/:id",auth,deleteBook);
router.post('/:id/upload-cover',auth,upload.single('cover'),uploadBookCover);

// Single file upload (field name: "cover")
router.post("/upload-cover", upload.single("cover"), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No file uploaded" });
        }
        res.status(200).json({
            message: "File uploaded successfully!",
            file: req.file,
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Multiple uploads (field name: "attachments")
router.post("/upload-attachments", upload.array("attachments", 5), (req, res) => {
    res.status(200).json({
        message: "Multiple files uploaded successfully!",
        files: req.files,
    });
});

module.exports = router;