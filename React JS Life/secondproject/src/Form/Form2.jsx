import { useState } from "react"


export default function Form2() {



    let [input, setInput] = useState({
        firstname: "",
        lastname: "",
        email: "",
        phone: "",
        companyname: "",
        businesscategory: "",
        location: ""

    })



    function FormChange(e) {
        let key = e.target.name;
        let value = e.target.value;

        setInput({
            ...input,
            [key]: value
        })
    }

    console.log(input);



    function HandleSubmit(e) {
        e.preventDefault();
        setInput({
            firstname: "",
            lastname: "",
            email: "",
            phone: "",
            companyname: "",
            businesscategory: "",
            location: ""
        })
    }
    let obj = {
        backgroundColor: "white",
        border: "2px solid",

        flexDirection: "flrxColumn"
    }
    let lobj = {
        padding:"10px"

    }

    return (
        <div className=" w-[screen] h-[100vh] bg-purple-800 flex justify-center items-center " >
            <form action="" onSubmit={HandleSubmit} className="border-2 rounded-2xl   bg-gray-400 w-[650px] h-[500px]  justify-center">
                <h1 className="text-blue-500 font-bold font">Create an account</h1>

                <label htmlFor="" style={lobj}>First Name</label> 
                <input type="text" onChange={FormChange} name="firstname" style={obj} />

                <label htmlFor="" style={lobj}>Last Name</label>
                <input type="text" onChange={FormChange} name=" lastname" style={obj} />
                <br />
                 <br />

                <label htmlFor="" style={lobj}>Email Address</label>
                <input type="text" onChange={FormChange} name="email" style={obj} />

                <label htmlFor="" style={lobj}>Phone Number</label>
                <input type="text" onChange={FormChange} name="phone" style={obj} />
               
                <br />
                 <br />
               
                <label htmlFor="" style={lobj}>Company Name</label>
                <input type="text" onChange={FormChange} name="companyname" style={obj} />
                <br />

                <label htmlFor="" style={lobj}>Business Category</label>
                <input type="text" onChange={FormChange} name=" businesscategory" style={obj} />
                <br />

                <label htmlFor="" style={lobj}>Location</label>
                <input type="text" onChange={FormChange} name="location" style={obj} />
                <br />
                <br />
                <input type="submit" onChange={FormChange} className="bg-blue-800 w-[100px] rounded-2xl " />

            </form>
        </div>
    )
}



