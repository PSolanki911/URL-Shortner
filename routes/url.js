const express = require("express");
const {handleGenerateNewShrotURL, handleGetAnalytics,} = require("../controllers/url");

const router = express.Router();

router.post("/", handleGenerateNewShrotURL);

router.get("/analytics/:shortId", handleGetAnalytics);

module.exports = router;