const express = require("express");
const cors = require("cors");
require("dotenv").config();
const {handleChat} = require('./controllers/chatController')

const app = express();
const PORT = process.env.PORT;

app.use(
  cors({
    origin: "*",
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/chat', handleChat)
  

app.listen(PORT,() => {
  console.log(`server started on port ${PORT}`);
});
