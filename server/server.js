import connectBD from "./db/db.js";
import app from "./src/app.js";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 8000;

connectBD();

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
});

