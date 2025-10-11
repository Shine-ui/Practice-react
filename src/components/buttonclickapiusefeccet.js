import React, { useState } from 'react';

function ButtonFetch() {
  const [user, setUser] = useState(null);

  const fetchData = () => {
    fetch('https://jsonplaceholder.typicode.com/users/2')
      .then(res => res.json())
      .then(data => setUser(data));
  };

  return (
    <div>
      <button onClick={fetchData}>Load User</button>
      {user && <p>{user.name}</p>}
    </div>
  );
}
export default ButtonFetch;
