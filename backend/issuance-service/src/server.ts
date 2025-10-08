import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("pong");
});
app.listen(5000, (err) => {
  if (err) {
    console.error("error in running the inssuance service");
    process.exit(1);
  }

  console.log(`issuance service is running on port ${5000}`);
});
