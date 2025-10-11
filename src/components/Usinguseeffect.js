import React, { useEffect, useState } from 'react'

function Usinguseeffect() {

    const[users,setUsers] = useState([])

    useEffect(() => {

fetch('https://jsonplaceholder.typicode.com/users/')
.then(Response => Response.json())
.then(data =>{
    console.log(data)
    setUsers(data);
} );

    },[]);


  return (
   <div style={{ color: 'blue', fontSize: '30px', fontWeight: 'bold' }}>
  Using useEffect Example

 {users.map((user, index) => (
    <div key={user.id} style={{ margin: '10px 0', border: '1px solid gray', padding: '10px' }}>
            <p><strong style={{ color: 'red' }}>Name:</strong> {user.name}</p>
            <p><strong style={{ color: 'green' }}>Email:</strong> {user.email}</p>
          </div>
))}i


  {/* <button onClick={fetchapi}>fetch api</button> */}
</div>


    
  )
}

export default Usinguseeffect