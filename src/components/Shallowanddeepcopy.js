import React from 'react'

function Shallowanddeepcopy() {


// const object1 = {
//     name: "shalini",
//     age: 20,

//     Address:{
//         city: "sasaram",
//     }
// }
// const object2 = {...object1}

// object2.Address.city = "mumbai"
// console.log(object2)



// so problem is that agar mai object2 me change kar rahi level2 to dono me change ho raha agar ham 1st level tak krte hai to sirf object2 me hi change hoga example :


// const object1 = {
//     name: "shalini",
//     age: 27,

// }
// const object2 = {...object1}

// object2.Address = "sasaram";
// console.log(object2)

// to resolve this issue we use deep copy for 2 level







// const object1 = {
//     a:1,
//     b:2,
//     c:{
//         d:4,
//     }
// }

// const object2 = {...object1}
// object2.c.d = 15;
// console.log(object1)






// const obj1 = {
//   message: "hello",
//   address: {
//     city: "ssm"
//   }
// };

// const obj2 = { ...obj1 }; // shallow copy

// obj2.address.city = "delhi";

// console.log("obj1.address.city =", obj1.address.city);
// console.log("obj2.address.city =", obj2.address.city);



  return (
    <div>shallowanddeepcopy</div>
  )
}

export default Shallowanddeepcopy  