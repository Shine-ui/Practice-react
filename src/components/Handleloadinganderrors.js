

// using then and catch for handling error

import React, { useState, useEffect } from 'react';

function Handleloadinganderrors() {

    const[user,setuser] = useState([]);
    const[loading,setloading] = useState(true)
    const[error,seterror] = useState(null)

useEffect(()=>{
    
fetch('https://jsonplaceholder.typicode.com/users/')
.then((response)=>{
    if(!response.ok){
throw new Error('failed to fetch data')
    }
    return response.json();
})
.then((data)=>{
    setuser(data);
    setloading(false)

})

.catch((err)=>{
seterror(err.message);
setloading(false);
});
  }, []);
  return (
      <div>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {user.map((user) => (
        <div key={user.id}>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
        </div>
      ))}
    </div>
  )
}

export default Handleloadinganderrors