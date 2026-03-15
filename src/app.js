const express = require('express');
const uploadFile = require('../services/storage.service');
const multer = require('multer');
// const postModel = require('./model/PostModel');
const postModel=require('./models/Post.model')

const app = express();
app.use(express.json());

const upload = multer({storage: multer.memoryStorage()});


app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Create post route
app.post('/create-post', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "Image is required" });

    const result = await uploadFile(req.file.buffer);
    console.log(result);

    const post = await postModel.create({
      image: result.url,
      caption: req.body.caption
    });

    return res.status(201).json({
      message: "Post created successfully",
      post
    });
  } catch (error) {
    console.error(error); // log error to see what exactly is failing
    return res.status(500).json({ message: error.message });
  }
});


// app.get('/posts',async (req,res)=>{
//    const result=await post.find();
//    posts
// })


module.exports = app;