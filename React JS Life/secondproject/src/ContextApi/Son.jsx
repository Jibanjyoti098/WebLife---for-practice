import { useContext } from "react"
import { myGarage } from "./Garage"

const Son = () => {
    let data = useContext(myGarage);
    console.log(data);

    return (
        <div>
            <h1>son</h1>
            <h1>{data.car}</h1>
            <h1>{data.bike}</h1>
        </div>
    )
}

export default Son
