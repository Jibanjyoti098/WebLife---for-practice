import { useState } from "react";

export default function SimpleState(){


    // let count =0;
  let [count,setCount]= useState(0)




function incr(){
   setCount( count=count+1)
//    console.log(count);
   
}

function decr(){
   setCount( count=count-1)
//    console.log(count);
   
}

function reset(){
   setCount( count=0)
//    console.log(count);
   
}





return(
    <>
    <h1>Hello I am SimpleState</h1>
    
    <h1>Count: {count} </h1>
    <button onClick={incr}>Increment</button>
    <button onClick={decr}>Decrement</button>
    <button onClick={reset}>Reset</button>
    </>
)

}
