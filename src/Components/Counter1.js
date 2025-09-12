import React,{useState} from 'react';
import '../CSS/Counter.css';
function Counter1(){
    const [counter,setCounter]=useState(0);
    const Increment=()=>{
        setCounter(counter+1);
    }
    const Decrement=()=>{
        if(counter>0){
            setCounter(counter-1);
        }
        else{
            setCounter(0);
        }
    }
    return(
        <div>
            <h1>Function Component</h1>
            <div className='counter'>
                
                <button onClick={Decrement}>-</button>
                <h1>{counter}</h1>
                <button onClick={Increment}>+</button>

            </div>
        </div>
    )
}

export default Counter1;
