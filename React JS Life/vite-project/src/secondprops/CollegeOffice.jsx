import YourPortal from './YourPortal'

const CollegeOffice = () => {
    //  let guest = prompt("Enter Your Name");
    // let guest = 'dev';

    let StudentInfo = {
            name: "Debadatta Dash",
            age: 21,
            rollNO: 117

        }


    function greet(name) {
        alert(`${name} Welcome to IPSAR COLLEGE`);
    }

    let management = true;

  
    return (

        <YourPortal StudentIn={StudentInfo} Greating={greet} mange={management} />

    )
}

export default CollegeOffice
