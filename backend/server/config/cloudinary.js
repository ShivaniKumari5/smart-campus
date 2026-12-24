const cloudinary = require('cloudinary').v2;

// code link cloudinary{integration}
cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET,
    secure: true
})
// Binary of File = Buffer

const uploadFileFun =  async (buffer,filename)=>{
  return new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
            {
                public_id: filename,
                resource_type: "image",

            },

        //     (error, result) => {

        //         if (error) {
        //             console.log("CLOUDINARY UPLOAD ERROR:", error);
        // console.log("ERROR MESSAGE:", error.message);
        // console.log("ERROR HTTP CODE:", error.http_code);
        // reject(error);
        //             // console.log(error);
                    
        //             // reject(error);
        //         } else {
        //             console.log(result);
                    
        //             resolve(result.secure_url);
        //         }

        //     }
        (error, result) => {
  if (error) {
    console.log("ERROR NAME:", error.name);
    console.log("ERROR MESSAGE:", error.message);
    console.log("HTTP CODE:", error.http_code);
    console.log("ERROR RESPONSE:", error.response);
    console.log("ERROR BODY:", error.response?.body);
    console.log("ERROR DETAILS:", error.error);
    return reject(error);
  }

  console.log("UPLOAD SUCCESS:", result.secure_url);
  resolve(result.secure_url);
}

        ).end(buffer);

    });
}

module.exports = {
    uploadFileFun
}