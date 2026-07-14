require("dotenv").config();

const cloudinary = require("cloudinary").v2;


cloudinary.config({

    cloud_name: process.env.CLOUD_NAME,

    api_key: process.env.CLOUD_API_KEY,

    api_secret: process.env.CLOUD_API_SECRET,

});


cloudinary.uploader.upload(
    "uploads/card3.jpeg-1783250585046.jpeg",
    {
        folder:"test"
    }
)

.then((data)=>{

    console.log("UPLOAD SUCCESS");

    console.log(data.secure_url);

})

.catch((err)=>{

    console.log("UPLOAD FAILED");

    console.log(err);

});