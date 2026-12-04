// import { useState } from "react";

const Counter = ({decrement, increment, count, Heading}) => {
  return (
    <div>
      <h1>{Heading}</h1>
      <button onClick={decrement}>-</button>
     <span style={{margin:'5px'}}> {count} </span>
      <button onClick={increment}>+</button>
    </div>
  );
};
  export default Counter;
