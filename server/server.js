import "dotenv/config";
import connectBD from "./db/db.js";
import app from "./src/app.js";

const PORT = process.env.PORT || 8000;

connectBD();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
