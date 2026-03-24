const express = require("express");
const app = express();




app.get("/" ,(req,res)=>{
res.send("Hello Express 👋");
});
app.get("/user/:id",(req,res)=>{
    res.send("user id is" +req.params.id);
})  
// Route Parameter

app.listen(3004,()=>{

    console.log("welcome shalini")
})