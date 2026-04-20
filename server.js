const express = require("express");
const mongoose = require("mongoose");
const userRoute = require("./routes/userRoute");
const cors = require("cors")

const server = express();
const port = 3001;
server.use(cors())
server.use(express.json());
mongoose
  .connect("mongodb://admin:admin@localhost/todo?authSource=admin")
  .then(() => {
    console.log("connected to data base");
  })
  .catch(() => {
    console.log("connection error");
  });
server.use(userRoute)

server.listen(port, () => {
  console.log("connection server");
});
