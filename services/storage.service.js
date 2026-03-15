const Imagekit = require("imagekit");

const imagekit = new Imagekit({
    
    privateKey : process.env.IMAGEKIT_PRIVATE_KEY,
    publicKey:process.env.IMAGEKIT_PUBLIC_KEY,
    urlEndpoint:process.env.IMAGEKIT_URL_ENDPOINT
});

async function uploadFile(buffer) {
  console.log(buffer)
 const result= await imagekit.upload({
    file : buffer.toString('base64'),
    fileName: "image.jpg",
    
  });
  return result;
}

module.exports = uploadFile;