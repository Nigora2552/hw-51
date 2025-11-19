import './App.css'
import {useState} from "react";
import Numbers from "./components/Numbers/Numbers.tsx";

const App = () => {
const [number, setNumber] = useState<number[]>([5, 11, 16, 23, 32]);

const generateNumber = () => {
  let numbers: number[] = [];

  while (numbers.length < 5){
    const random = Math.floor(Math.random() * 32) + 5;
    if(!numbers.includes(random)){
      numbers.push(random)
    }
  }
  numbers.sort((a,b) => a - b);
  setNumber(numbers)
}

  return (
    <>
      <button onClick={generateNumber} className='btn'>New Numbers</button>
      <div>
      {number.map((num, index) => (
          <Numbers key={index} number={num}/>
      ))}
      </div>
    </>
  )
};

export default App
