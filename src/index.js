require("dotenv").config();

const express = require("express");
const path = require("path");
const app = express();

const PORT = process.env.PORT || 8080

app.use(express.json());
const publicDirectoryPath = path.join(__dirname,'../public');

app.use(express.static(publicDirectoryPath));

app.listen(PORT, () => {
  console.log("Here we go!");
});

module.exports = app;
