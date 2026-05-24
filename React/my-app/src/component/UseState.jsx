import React, { useState } from 'react'

function UseState() {
  const [counter, setCounter] = useState(0);

  const increment = () => setCounter(counter + 1);
  const decrement = () => setCounter(counter - 1);
  const reset = () => setCounter(0);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',   // vertical centering
      alignItems: 'center',       // horizontal centering
      minHeight: '50vh',         // full screen height
      gap: '12px', 
                  // spacing between elements
    }}>
      <h1>{counter}</h1>
      <button onClick={increment} style={{width:'200px', backgroundColor:'blue', color:'white'}}>+</button>
      <button onClick={decrement} style={{width:'200px', backgroundColor:'blue', color:'white'}}>−</button>
      <button onClick={reset} style={{width:'200px', backgroundColor:'blue', color:'white'}}>reset</button>
    </div>
  )
}

export default UseState
