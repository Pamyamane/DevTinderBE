
const express = require('express');

const app = express();

app.use((req , res)=>{
    console.log("Hello World");
    res.send("Hello from the server")
})


app.listen(3000 ,()=>{
    console.log("Server is Running in port 3000");
}) 