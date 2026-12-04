import { useState } from 'react'
// import Heading from './components/Heading'
import Counter from './components/Counter'

const App = () => {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);

const increment = (stateToUpdate) => {

  if (stateToUpdate === "count1" && count1 <=9) {
    setCount1(count1 + 1);
  }

  if (stateToUpdate === "count2" && count2 <=9) {
    setCount2(count2 + 1);
  }
};

const decrement = (stateToUpdate) => {
  if (stateToUpdate === "count1" && count1 >=1) {
    setCount1(count1 - 1);
  }

  if (stateToUpdate === "count2" && count2 >=1) {
    setCount2(count2 - 1);
  }
}

return (
  <div>
  <Counter
  decrement={() => decrement("count1")}
  increment={() => increment("count1")}
  count={count1}
  Heading={"Counter 1"}
  />
  <br />
  <Counter
  decrement={() => decrement("count2")}
  increment={() => increment("count2")}
  count={count2}
  Heading={"Counter 2"}
  />
  </div>
)
};

export default App;
