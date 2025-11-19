import './App.css'
import {useState} from "react";
import Numbers from "./components/Numbers/Numbers.tsx";

const App = () => {
const [number, setNumber] = useState<number[]>([5, 11, 16, 23, 32]);

const generateNumber = (min,max) => {
  const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
}

  return (
    <>
      {number.map((num, index) => (
          <Numbers key={index} number={num}/>
      ))}
    </>
  )
};

export default App
