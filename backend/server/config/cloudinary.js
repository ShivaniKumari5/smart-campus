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
                resource_type: "auto",
                upload_preset: "smart-campus-upload"
            },

            (error, result) => {

                if (error) {
                    console.log("CLOUDINARY UPLOAD ERROR:", error);
        console.log("ERROR MESSAGE:", error.message);
        console.log("ERROR HTTP CODE:", error.http_code);
        reject(error);
                    // console.log(error);
                    
                    // reject(error);
                } else {
                    console.log(result);
                    
                    resolve(result.secure_url);
                }

            }

        ).end(buffer);

    });
}

module.exports = {
    uploadFileFun
}