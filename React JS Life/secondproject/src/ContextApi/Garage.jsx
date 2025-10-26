import { createContext } from "react"

 export let myGarage= createContext();


 
const Garage = ({children}) => {
  
    
      let valuestuffs = {
        car: "supra-mk5",
        bike: "kawasaki ninja h2r"
      }

  return(
    <myGarage.Provider value={valuestuffs}>
     {children}
    </myGarage.Provider>

    
  )
}

export default Garage
