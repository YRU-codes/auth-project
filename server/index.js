const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/get-message",(req, res)=>{
    res.json({message : "get message from backend..."});
})

const port = process.env.PORT || 5000;
app.listen( port, ()=> console.log("server listen on "+port) );