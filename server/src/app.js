import express from "express";
import Post from "../model/post.model.js";
import multer from "multer";
import imageKit from "../service/imageKit.js";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

const upload = multer();

app.post("/posts", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).send({
        error: "Image is required",
      });
    }
    if (!req.body.description) {
      return res.status(400).send({
        error: "Description is required",
      });
    }
    const image_url = await imageKit(req.file);
    await Post.create({
      image: image_url,
      description: req.body.description,
    });
    res.status(201).send({
      message: "Data Created",
    });
  } catch (error) {
    console.log(error);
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

app.delete("/posts/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await Post.findByIdAndDelete(id);
    res.status(200).send({
      id: id,
      message: "Post deleted successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      error: "Deletion fail !",
    });
  }
});

export default app;
