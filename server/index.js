const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/contact", (req, res) => {
  console.log(req.body);
  res.json({ success: true, message: "Message received" });
});

app.listen(5000, () => console.log("Server running on 5000"));
