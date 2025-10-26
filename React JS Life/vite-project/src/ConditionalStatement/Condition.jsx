export default function Conditional(){
//     if(true){
//         return(
//             <h1>Hello i am Dev</h1>
//         )
//     }
//     else{
//         return(
//             <h1>I am else part.</h1>
//         )
//     }
 
   let flag = "true"
     let result = flag?"I am true":"I am False"


     return(
        <>
        <h1>{result}</h1>
        </>
     )
}