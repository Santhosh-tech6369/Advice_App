import {useState} from 'react';
import './App.css';

function App() {
  const [advice,setadvice] = useState(" Click Button to Get Advice");
  const[count,setcount]= useState(0)
 async function getAdvice(){
   const res = await fetch("https://api.adviceslip.com/advice");
   const data = await res.json();
   setadvice(data.slip.advice);
   setcount((c)=> c + 1);
  }
  return (
    <>
    <div>
    
      <h1>{advice}</h1>
      <button onClick={getAdvice}>Get Advice</button>
      <h5>You have read {count} advice</h5>
    </div>
    
    </>
  );
}

export default App;
