const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// 🔴 GLOBAL LOGGER (ADD THIS)
app.use((req, res, next) => {
  console.log("INCOMING:", req.method, req.url);
  next();
});

app.use("/sync", require("./routes/sheetSync"));

module.exports = app;
