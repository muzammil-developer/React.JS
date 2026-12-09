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


const students = [
  { name: "Muzammil", batch: 22, isActive: true, id: 34235 },
  { name: "ahmed", batch: 22, isActive: false, id: 345435 },
  { name: "bilal", batch: 22, isActive: true, id: 14323 },
]
const App = () => {
  return (
    <div>
      <h1>Students</h1>
      <ul>
        {
          students.map(({ name, batch = 22, isActive, id }, index) => (
            <li className='list-item' key={`${id}-${index}`}>
              <p>name: {name}</p>
              <p>batch: {batch}</p>
              <button style={{ backgroundColor: isActive ? "red" : "green", color: 'white' }}>
                {isActive ? "Deactivate" : "Activate"}</button>
            </li>
          ))}
      </ul>
    </div>
  );
};


const students = [
  { name: "Muzammil", batch: 22, isActive: true, id: 34235 },
  { name: "ahmed", batch: 22, isActive: false, id: 345435 },
  { name: "bilal", batch: 22, isActive: true, id: 14323 },
];
import Students from './components/students';

const App = () => {
  return (
    <div>
      <h1>Students</h1>
  <Students students={students}/>
    </div>
  );
};


export default App;
