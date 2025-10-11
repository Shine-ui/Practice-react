import React from 'react'

function Functionexample() {


//  function add(a,b){
//     console.log(arguments);
//     return a + b

//  }
    
// add(12,15);
    //    output:[Arguments] { '0': 12, '1': 15 }  noraml function ke sth arguments use kar skte hai


// const add = (a, b) => {
//   console.log(arguments);
//   return a + b;
// };

// add(12, 15); // 

//    output :ReferenceError: arguments is not defined  arrow function ke sth ni kar skte


//    this keyword



// const obj = {
//     name : "shalini",
//     address: "new delhi",
// greet()
// {
//     console.log(this.name,this.address);
// }};
// obj.greet();
//   output : shalini  normal function is sth this keyword ka use kar skte h

// const obj = {
//   name: "Anand",
//   greet: () => {
//     console.log(this.name); // ❌ `this` is NOT `obj`
//   }
// };
// obj.greet(); // undefined

// output : undefine arrow function ke sth this use ni kar skte undefine output aayega



// console.log(this); // In browser → Window object
// "use strict";
// function test() {
//   console.log(this); // undefined
// }
//  output : undefine not work with use strict


// setTimeout or Callbacks, this Is Lost


// const user = {
//   name: "Shalini",
//   greet() {
//     setTimeout(function () {
//       console.log(this.name); // ❌ undefined
//     }, 1000);
//   }
// };


// agar hame setTimeout ke sth use krna hai to ham arrow function ke sth use karenge:


// setTimeout(() => {
//   console.log(this.name); // ✅ "Shalini"
// }, 1000);


// const obj = {
//   name: "shalini",
//   makefunction: function(){
//     return 'hello, ${this.name}';
//     return `hello, ${this.name}`;
// console.log(obj.makefunction())
//   }
// };

// console.log(obj.makefunction());






// let object = {
//   name:"shalini",
//   age:27,
//   greet:function(){
//     return`hello${this.name}`;
//   }
// };

// let newfunction = object.greet

// console.log(newfunction());


// output: Uncaught TypeError: Cannot read properties of undefined qki In JavaScript, this refers to the object that calls the function.

// to resolve this issue we can use Bind 


// let newfunction = object.greet.bind(object);
// console.log(newfunction()); // ✅ Output: "helloshalini"




let name = "shine"

function getdata(){
  console.log(name);
  var name ="shalini"
}

getdata();

  return (
    <div>Functionexample</div>
  )
}

export default Functionexample