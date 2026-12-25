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





// cloud test
app.get("/test-cloudinary", async (req, res) => {
  try {
    const result = await cloudinary.uploader.upload(
      "https://res.cloudinary.com/demo/image/upload/sample.jpg",
      {
        public_id: "smart-campus-test-" + Date.now(),
        resource_type: "image"
      }
    );

    res.json({
      success: true,
      url: result.secure_url
    });

  } catch (error) {
    console.log("DIRECT UPLOAD ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
      http_code: error.http_code
    });
  }
});

const indexroute = require('./server/routes/indexRoutes');
app.use('/index', indexroute);


const aiRoutes = require("./server/routes/aiRoutes");
app.use("/api/ai", aiRoutes);

app.get("/api/ai/test", (req, res) => {
    res.status(200).json({
        success: true,
        message: "AI route is working!"
    });
});


app.use("/", (req, res) => {
    return res.send("server running")
})


const mongo = require('./server/config/db');
require('./server/config/seed').createFirstUser();
// const PORT=3000

app.listen(PORT, (req, res) => {
    console.log("server is running at ", PORT);
})