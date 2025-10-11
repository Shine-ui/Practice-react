import React, { useEffect, useState } from 'react'

function Syncawait() {



const[user,setuser] = useState([]);
useEffect(() => {
async function Shalini(){
  
const response =  await fetch('https://jsonplaceholder.typicode.com/users/');
const data =  await response.json();
  setuser(data);
};
Shalini();
},[]);


  return (
    <div>syncawait</div>
  )
}

export default Syncawait