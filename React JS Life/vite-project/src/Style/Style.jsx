// import { useState } from "react";



// export default function Style(){

// //   let obj ={
// //     color:"red",
// //     backgroundColor:"black"
// //   }

// let [isTrue,setTrue]= useState(true)


// function Tr(){
//       setTrue((t) => !t);
// console.log("I am False");

// }

// let res= isTrue ? "I am True" : "I am False"


//     return(
//         <>
//            {/* <h1 style={obj}>Hello I am a Developer.</h1> */}

           
//              <h1>Click: {isTrue ? "I am True" : "I am False"}</h1>
//            <button>{isTrue ? "I am True" : "I am False"}</button>
//            <button  onClick={Tr}> Clickme!!</button>

//         </>
        
//     )
// }
import { useState } from "react"

export default function Style(){

 let [light,setLight] = useState(true);   



const DAN = ()=>{
        setLight((t) => !t);
  };
     
const obj={
  backgroundColor: light?"white":"black",
  color:light?"black":"white",
  height: "100vh",
}



  return(
    <div  style={obj}>
        <h1>Hii I am a button {  light?"Light Mode":"Night Mode"} </h1>
        <button onClick={DAN}>Click me!!</button>
    </div>
  )
}

