import { useState } from 'react'
import './App.css'
import useCounter from "./hooks/useCounter";
import useCounterWithStep from './hooks/useCounterWithStep';
import useInput from './hooks/useInput';

function App() {
 
  // const {value, inc, dec, reset} = useCounter();
  // const {value, inc, dec, reset} = useCounterWithStep(5,5);
  const {value, onChange, reset} = useInput();

  return (
    <>

     <section>
        <input value={value} onChange={onChange}/>
     </section>
    </>
  )
}

export default App
