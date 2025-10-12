const express = require("express");
const router = express.Router();
const {
    getAllAuthors,
    getAuthorByID,
    createAuthor,
    editAuthor,
    deleteAuthor
} = require("../controllers/authorController");
const { verifyToken, isAdmin } = require("../middleware/auth");


router.get("/", getAllAuthors);
router.get("/:id", getAuthorByID);

router.post("/", verifyToken, isAdmin, createAuthor);
router.put("/:id", verifyToken, isAdmin, editAuthor);
router.delete("/:id", verifyToken, isAdmin, deleteAuthor);

module.exports = router;
