const express = require("express");
const app = express();

app.use(express.json());
//  ek imp thing jb v ham post use krte hai jaise code m mention kiya(req.body) to uske 
// liye hame app.use(express.json()) likhna hota hai


// we have list of data

const users =[
    {id:1 ,name:"shalini"},
    {id:2,name:"shine"},
    {id:3,name:"rani"}
]
// fine user id 
app.get("/fetchdata/:id" ,(req,res)=>{
 const userId = Number(req.params.id);
  const user = users.find(u => u.id === userId);

//   then ab error ka logic lagaungi jaise  agar galat id dale user:

if(!user){
    return res.status(404).json({
    message:"user not found"
    })
}
//  now ab ham POST API (new user add)

app.post("/users",(req,res) => {
   const newUser =  req.body;
   users.push(newUser);

   res.status(201).json({
    message: "user created",
    data: newUser
   });
});


   res.json(user);   
});




app.get("/fetchapi" ,(req,res)=>{
 res.send("open fetch api")
})

app.listen(3005,()=>{
    console.log("welcome fetch data")
})




