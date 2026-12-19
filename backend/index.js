const express = require('express');
var cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
const cloudinary = require("cloudinary").v2;

// if you send www-urlendecoded then my server will read it.
app.use(express.urlencoded({ extend: true }));

app.use("/images", express.static("server/public/images"));

require("dotenv").config();

const PORT = process.env.PORT || 3000;
const indexroute = require('./server/routes/indexRoutes');
app.use('/index', indexroute);



app.use("/", (req, res) => {
    return res.send("server running")
})


const mongo = require('./server/config/db');
require('./server/config/seed').createFirstUser();
// const PORT=3000

app.listen(PORT, (req, res) => {
    console.log("server is running at ", PORT);
})