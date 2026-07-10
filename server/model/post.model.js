import mongoose from "mongoose";

const postSchema = mongoose.Schema({
    image: String,
    description: String
});

const Post = mongoose.model("post", postSchema);

export default Post;
