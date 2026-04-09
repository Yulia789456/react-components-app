//Set break points where you lose the code
// imports
// useState stores changing data (like count)
// useEffect runs code when something happens (lifecycle)
import React, { useState, useEffect } from "react";

// main component
// parent component
function Lifecycle() {
  // state
  // count = current value (starts at 0)
  // setCount = function to update it
  const [count, setCount] = useState(0);

  // useEffect for componentDidMount and componentDidUpdate
  // use Effect (lifecycle logic)
  // this runs when component first loads (mount) OR when count changes
  // [count] means Run this effect only when count changes
  useEffect(() => {
    console.log("Component mounted or updated"); // debugger

    return () => {
      //debugger
      console.log("Component will unmount"); // debugger
    }; // debugger
  }, [count]);

  // update functions
  // these update the state
  const incrementCount = () => {
    setCount(count + 1); // debugger
  };

  const decrementCount = () => {
    setCount(count - 1); // debugger
  };

  // JSX (UI)
  // CounterDisplay shows the number
  // CounterControls has buttons
  // Parent passes data (count); functions incrementCount and decrementCount
  return (
    <div>
      <h1>Lifecycle Monitor</h1>

      <CounterDisplay count={count} />
      <CounterControls
        onIncrease={incrementCount}
        onDecrease={decrementCount}
      />
    </div>
  );
}

// Child component #1
// just displays the number
function CounterDisplay({ count }) {
  return <p>Current Count Value: {count}</p>;
}

// Child component #2
// giving the user buttons to control the counter
// calls the function when clicked
function CounterControls({ count, onIncrease, onDecrease }) {
  return (
    <>
      <button onClick={onIncrease}>Increment</button>
      <button onClick={onDecrease}>Decrement</button>
      {console.log(count)}
    </>
  );
}

export default Lifecycle;
