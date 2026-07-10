import mongoose from "mongoose";

async function connectBD() {
    try {
        await mongoose.connect(`${process.env.DB_URL}/PostDB`);
        console.log("Database connected")
    }catch (error) {
        console.log("Database Connection fail : ",error)
    }
}


export default connectBD;

