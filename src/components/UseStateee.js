import React, { useEffect, useState } from 'react';

function UseStateee() {
  const [count, setCount] = useState(0);
  const [countone, setCountone] = useState(0);
  const [user, setUser] = useState(null); // null because we’ll store one user only

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users/1') // fetch only one user
      .then(response => response.json())
      .then(data => {
        console.log("📦 API Response:", data);
        setUser(data);
      });
  }, []);

  function newcount() {
    setCount(count + 1);
  }

  function newcountone() {
    setCountone(countone - 1);
  }

  return (
    <div>
      <h2>👤 User Data:</h2>
      {user ? (
        <div>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>
      ) : (
        <p>Loading user...</p>
      )}

      <h1>Count: {count}</h1>
      <h1>Count One: {countone}</h1>

      <button onClick={newcount}>Increment</button>
      <button onClick={newcountone}>Decrement</button>
    </div>
  );
}

export default UseStateee;
