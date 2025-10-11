import React, { useEffect, useState } from 'react'
import axios from 'axios';

const MyComponent = () => {
  const [state, setState] = useState([]); // Initialize state as an empty array

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/posts')
    .then(response => {

      setState(response.data)
      // console.log(response.data); // ✅ log the actual data
    })
    .catch(error => {
      console.error('Error fetching data:', error);
    });


  
  }, []);
  

return (

    <div>
    <h1>Posts</h1>
    <ul>
      {state.map(post => (
        <li key={post.id}>
          <div>
          <h1>{post.title}</h1> 
        <h2>{post.body}</h2>
        </div>
        </li>
      ))}
    </ul>
  </div>
  )
}

export default MyComponent
