

const Porrtal = (props) => {
    console.log(props);
    return (
        <>


             <h1>Wlcome to IPSAR COLLEGE🏡 </h1>

            <p><strong>Name:</strong>{props.StudentIn.name}</p>
            <p><strong>Age:</strong>{props.StudentIn.age}</p>
            <p><strong>Roll-No:</strong>{props.StudentIn.rollNO}</p>
           {props.Greating(props.StudentIn.name)}
           
           <h3>Management:{props.mange?"Yes":"NO"}</h3>
            
        </>
    )
}
export default Porrtal
