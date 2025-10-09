import express from "express";
import dotenv from "dotenv";
import issuanceRouter from "./routes/issuance.routes";

dotenv.config();

const app = express();

app.use(express.json());

app.get("/", issuanceRouter);

app.listen(5000, (err) => {
  if (err) {
    console.error("error in running the inssuance service");
    process.exit(1);
  }

  console.log(`issuance service is running on port ${5000}`);
});
