import React, { useState, useEffect } from 'react';

function Counter() {
  const [count, setCount] = useState(0); 

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    setCount(count - 1);
  };

  useEffect(() => {
    console.log(`Count changed to: ${count}`);
  }, [count]); // ✅ Runs when 'count' changes

  return (
    <div>
      <h2>Counter: {count}</h2>
      <button onClick={handleIncrement}>➕ Increment</button>
      <button onClick={handleDecrement}>➖ Decrement</button>
    </div>
  );
}

export default Counter;
