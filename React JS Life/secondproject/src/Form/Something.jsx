import React, { useEffect } from 'react'
import { useState } from 'react'

export default function Something() {

    let[Counter,setCounter]=useState(0);
    let[Hitter,setHitter]=useState(0);
    
   
    function valuable(){
        console.log("shjghdf");
        console.log("shjghdf");
        console.log("shjghdf");
        console.log("*******");    
    }


   useEffect(()=>{
    valuable()
   },[Hitter]
)




  return (
    <div>
      <button onClick={()=>setCounter(Counter=Counter+1)}>Counter{Counter}</button>
<br />
      <button onClick={()=>setHitter(Hitter=Hitter+1)}>Hitter{Hitter}</button>

    </div>
  )
}