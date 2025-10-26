import GuestHouse from "./GuestHouse"

const Office = () => {
    //  let guest = prompt("Enter Your Name");
    // let guest = 'dev';

    let GuestInfo = {
        name: "Debadatta Dash",
        age: 21,
        roomNO: 117

    };

    function greet(name){
        alert(`${name} Welcome to Great Guest House`);
    }



    return (

        <GuestHouse GuestIn={GuestInfo} Greating={greet} />

    )
}

export default Office
