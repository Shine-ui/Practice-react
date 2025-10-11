

import React from 'react'

function user() {

// Example 1 

//  let obj = {
//   name: "shalini",
//   address: "delhi"
// };

// let newobject = obj;
// newobject.name = "shine";

// console.log(obj)
// output:shine:  reason jab ek object ko dusare object me copy kiya to uski value copy ni hue refrence copy hua but ek variable ko dusre vaue m copy krte hi to uski value hoti h
//  Example 2

// let name = "shine"
// let newname = name;
// newname = "swati"
// console.log(name);

// output:shine
  
// Example 3


// let object = {
//   name: "shalini",
//   address: "delhi",
// };

// let newobject = object;
// newobject.name = "anand";
// console.log(object.name);

// agar isko resolve krna hai to wo use ham object.assign({},object) use karemnge example called deep shallow copy

// let details = {
//   name: "shalini",
//   post: "developer",
//   address: {
//     city: "delhi",
//     pincode: 1111,
//   }
 
// };
// let newdetails = Object.assign({},details)
// newdetails.name = "shinesss",
// newdetails.post = "QA"
// newdetails.address.city = "gurgoan" ,
// console.log(details.post)
//   2nd level tak ye logic kaam ni krta isliye we use some other method we use deep copy




// let details = {
//   name: "shalini",
//   post: "developer",
//   address: {
//     city: "delhi",
//     pincode: 1111,
//   }
 
// };
// let newdetails = JSON.parse(JSON.stringify(details));
// newdetails.name = "shinesss",
// newdetails.post = "QA"
// newdetails.address.city = "gurgoan" ,
// console.log(details.address.city)





  return (
    <div>Object.freeze</div>
  )
}

export default user;