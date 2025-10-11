import React from 'react'

function asyncawaitwithtrycatch() {



// question: u have three api 
// 1.Get the user
// 2.Get their posts (using user.id)
// 3.Get comments for the first post (using posts[0].id)

async function user(){

try{
  // 1️⃣ Fetch post #1
const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
const post = await response.json();
 console.log("Post:", post);


// 2️⃣ Fetch the user who wrote this post:


 const response2 = await fetch(`https://jsonplaceholder.typicode.com/users/${post.userId}`);
    const userData = await response2.json();
    console.log("UserData:", userData);

  // 3️⃣ Get comments for the first post

     const response3 = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${post.id}`);
  const comments = await response3.json();
  console.log("comments:",comments)

}
catch(err){
  console.log('fetching error', err)

}

}
user();









// 🎯 Challenge
// Ek hi time par fetch karo:

// ➡ /users/1 → user ka details

// ➡ /posts?userId=1 → user ke saare posts

// ➡ /albums?userId=1 → user ke saare albums

// Sab ka data print karo.  iska solution hai  using Promise.all()




async function fetchUserData() {
  try {
    // 1️⃣ Teeno request ek saath start karo
    const [userRes, postsRes, albumsRes] = await Promise.all([
      fetch("https://jsonplaceholder.typicode.com/users/1"),
      fetch("https://jsonplaceholder.typicode.com/posts?userId=1"),
      fetch("https://jsonplaceholder.typicode.com/albums?userId=1")
    ]);

    // 2️⃣ Teeno ka JSON ek saath convert karo
    const [user, posts, albums] = await Promise.all([
      userRes.json(),
      postsRes.json(),
      albumsRes.json()
    ]);

    // 3️⃣ Print data
    console.log("User Details:", user);
    console.log("Posts:", posts);
    console.log("Albums:", albums);

  } catch (err) {
    console.log("Fetching error:", err);
  }
}

fetchUserData();








  return (
    <div>asyncawaitwithtrycatch</div>
  )
}

export default asyncawaitwithtrycatch