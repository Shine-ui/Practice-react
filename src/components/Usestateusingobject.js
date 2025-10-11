import React, { useEffect, useState } from 'react';


function Stateobject(){
const [input,setinput] = useState({
    name:"",
    age:"",
    phone:"",
    gender:"",
});

 function nameenter(e) {
    const { name, value } = e.target;
  setinput((prev) => ({
      ...prev,
      [name]: value,
    }));
    console.log(`${name}: ${value}`);
  }


  return (
    <div>
        <input type = "text" value={input.name} placeholder="plz enter your name" name="name" onChange = {nameenter}/>
        <input type = "text" value={input.age} placeholder="plz enter your age"  name="age"onChange ={nameenter}/>
        <input type = "text" value={input.phone} placeholder="plz enter your phone number" name="phone" onChange={nameenter}/>
          <select
        name="gender"
        value={input.gender}
        onChange={nameenter}
      >
        <option value="">Select gender</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>
    
    <button>submit</button>
    </div>
  )
}

export default Stateobject;