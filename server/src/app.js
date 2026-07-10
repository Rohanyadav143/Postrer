import express from "express";
import Post from "../model/post.model.js";
import mongoose from "mongoose";
import multer from "multer";
import imageKit from "../service/imageKit.js";

const app = express();

app.use(express.json());

const upload = multer();

app.post("/posts", upload.single("image"), async (req, res) => {
  try {
    const image_url = await imageKit(req.file);
    await Post.create({
      image: image_url,
      description: req.body.description,
    });
    res.status(201).send({
      message: "Data Created",
    });
  } catch (error) {
    res.status(500).send({
      error: "Data creation fail !",
    });
  }
});

app.get("/posts", async (req, res) => {
  try {
    const data = await Post.find();
    res.status(200).send({
      message: "Data Get",
      data: data,
    });
  } catch (error) {
    res.status(500).send({
      error: "Data getting error !",
    });
  }
});

export default app;
