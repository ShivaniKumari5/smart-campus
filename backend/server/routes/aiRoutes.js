const express = require("express");
const router = express.Router();
const AIController = require("../api/ai/aiController");
const verifyToken = require("../middleware/tokenChecker");

router.post("/ask",verifyToken,AIController.chatWithAI);
module.exports = router;