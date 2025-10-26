

const GuestHouse = (props) => {
    // console.log(props);
    return (
        <>
          {/* //  <h1>Wlcome to GuestHouse🏡{props.GuestIn.name} </h1>  */}


            <h1>Wlcome to GuestHouse🏡 </h1>

            <p><strong>Name:</strong>{props.GuestIn.name}</p>
            <p><strong>Age:</strong>{props.GuestIn.age}</p>
            <p><strong>Room-NO:</strong>{props.GuestIn.roomNo}</p>
            {props.Greating(props.GuestIn.name)}

        </>
    )
}

export default GuestHouse
