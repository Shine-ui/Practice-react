import React from 'react'

function jsoutputbasedquestion() {

// function Example1(){
  
//     console.log("my name is",name)
//     console.log("my age is",age)
//     var name="shalini";
//     let age = 20;
// }
// Example1()

// function Example2(a,b){
//     return a + b;
// }
// console.log(Example2(10,"20"));

// function Example3(){
//      "use Strict";
//      salary = 2000;
//     console.log(salary)

// }
// Example3()
//  function Example4 (){
//     var name = "shalini"
//     var name = "anand"
    
//  }
//  console.log(name);

// Example4();

// function Example5(){
//     var name = "shalini";
//     let name = "anand"
//     console.log(name)
// }
//  Example5();

// function Example6() {
//   const obj = { 1: "a", 2: "b", 3: "c" };
//   const set = new Set([1, 2, 3, 4, 5]);

//   console.log(obj.hasOwnProperty("1")); // (1)
//   console.log(obj.hasOwnProperty(1));   // (2)
//   console.log(set.has("1"));            // (3)
//   console.log(set.has(1));              // (4)
// }
// Example6();
// output is  return true because "1" and 1 refer to the same key in the object.
// but in set case key is always check unique key false and true 


// function Example7(){
//     const data = {
//         a: "1" ,
//         b: "2" , 
//         a: "3" , 
//         d: "4" ,
//         b: "8" ,
//     }
//     console.log(data);

// }
// Example7();

// output is:
// a:"3"  b:"8" d: "4" because in object keys must be unique. If a key is repeated to last me jo likha hoga wahi show karega

// function Example8(){
//     return(() =>0) ();
// }
// console.log(typeof Example8());

// Example8();


// function Example9()
// {
//     const data = [... "apple"]
//     console.log(data)
// }
// Example9();

// output:  ['a', 'p', 'p', 'l', 'e'] 

// let name = "dev"
// function Example10(){
//     console.log(name);
//      var name = "shalini";
   

// }

// Example10();  output: in case of var it show undefine but in let it show ReferenceError: Cannot access 'name' before initialization

// const user = {
//   email: 'shalini@gmail.com',
//   updateemail: (email) => {
//     this.email = email;
//   }
// };

// user.updateemail("latest");
// console.log(user.email);

// const add = (a, b) => {
//   console.log(arguments);
//   return a + b;
// };

// add(12, 15); // ✅ 27


function add(a,b){
  console.log(a,b);
  return a + b;
};

add(12, 15); // ✅ 27



  return (
    <div>jsoutputbasedquestion</div>
  )
}

export default jsoutputbasedquestion