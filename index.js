const express = require("express");
const {conncetToMongoDB} = require("./connect");
const URL = require('./models/url');
const path = require("path");
const cookieParser = require("cookie-parser");
const {checkForAuthentication, restrictTo} = require("./middlewares/auth");

const staticRoute = require("./routes/staticRoutes");
const urlRoute = require("./routes/url");
const userRoute = require("./routes/user");

const app = express();
const PORT = 8002;

conncetToMongoDB("mongodb://127.0.0.1:27017/short-url")
.then(() => console.log("MongoDB Connnected"));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(checkForAuthentication);

app.set("view engine" , "ejs");
app.set("views", path.resolve("./views"));


app.use("/url", restrictTo(["NORMAL", "ADMIN"]),urlRoute);
app.use("/", staticRoute);
app.use("/user", userRoute);



app.get("/:shortId", async(req,res) => {
    const shortId = req.params.shortId;
   const enetry = await URL.findOneAndUpdate(
        {
            shortId,
        },
        { 
             $push: {
            visits: {
                timestamp: Date.now(),
            },
        },
    },
    {
        new: true
    }
);
    if(!enetry){
        return res.status(404).send("Short URL Not Found");
    }
   res.redirect(enetry.redirectURL);
});

app.delete("/api/:shortId" , async(req,res) => {
    const shortId = req.params.shortId;
    const result = await URL.deleteOne({ shortId });
    return res.json("Entry Deleted");
})
app.listen(PORT, () => console.log(`Server Started at PORT: ${PORT}`));