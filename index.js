//import express.js to our file

const express = require("express");

//calling express into our app
const app = express();

//port allocation

const port = 3000;

app.get('/',(req,res)=>
{
    console.log("Get request success");
    res.send("hello request recieved");
});

app.listen(port,()=>
{
    console.log("app is running");
})