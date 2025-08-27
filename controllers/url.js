const { nanoid } = require("nanoid");
const URL = require("../models/url");
async function handleGenerateNewShrotURL(req,res) {
    const body = req.body;
    if(!body.url) return res.status(400).json({error: "URL is Require"})
    const shortId = nanoid(8);
    await URL.create({
        shortId: shortId,
        redirectURL: body.url,
        visits: [],
        createdBy: req.user._id,
    });
    return res.render("home", {
        id: shortId,
    });
   
}

async function handleGetAnalytics(req,res) {
    const shortId = req.params.shortId;
    const result = await URL.findOne({ shortId });
    return res.json({totalClicks: result.visits.length,
        analytics: result.visits
    })
}



module.exports = {
    handleGenerateNewShrotURL,
    handleGetAnalytics,
}