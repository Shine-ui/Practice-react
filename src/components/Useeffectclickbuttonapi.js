// src/components/buttonClickUseEffect.js
import React, { useState, useEffect } from 'react';

function ButtonClickUseEffect() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('Component mounted or count changed:', count);
  }, [count]);

 return (
  <div style={{ border: '1px solid red', padding: '10px' }}>
    <p>You clicked {count} times</p>
    <button onClick={() => setCount(count + 1)}>Clicksss me</button>
  </div>
);

}

export default ButtonClickUseEffect;
