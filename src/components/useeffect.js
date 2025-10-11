import React, { useEffect, useState } from 'react';



function Inputexample(){


const [name, SetName] = useState("");

const [age,SetAge] = useState("")
 

function ChangeName(e){
    SetName(e.target.value);
 console.log("Name:", e.target.value);
}

function ChangeAge(e){
SetAge(e.target.value);
console.log("age" ,e.target.value)
}


function show(name){
  console.log(name);
}
show()

  return (
    <div>

        <input type="text" name ="name" value = {name} onChange={ChangeName}/>
        <input type="text" name ="age" value = {age}onChange ={ChangeAge}/>

    </div>
  )

}
export default Inputexample;
