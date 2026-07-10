import express from "express";
import Post from "../model/post.model.js";

const app = express();

app.use(express.json());

app.post("/posts", async(req, res) => {
    res.status(201).send({
        message: "Data Created"
    });
});

app.get("/posts", async (req, res) => {
    res.status(200).send({
        message:"Data Get"
    })
})

export default app;