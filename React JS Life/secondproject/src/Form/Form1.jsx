import React, { useState } from 'react'

function Form1() {

    let [input, setInput] = useState({
        username: "",
        useremail: ""
    })


    function FormChange(e) {
        let key = e.target.name;
        let value = e.target.value
        setInput({
            ...input,
            [key]: value,

        })

    }
    console.log(input);


    function FormSubmit(e) {
        e.preventDefault();
        setInput({
            username: '',
            useremail: ''
        });
    }



    return (
        <div>
            <form onSubmit={FormSubmit} >

                <label >User-Name</label>
                <input value={input.username} type="text" onChange={FormChange} name='username' />

                <label >User-Email</label>
                <input value={input.useremail} type="text" onChange={FormChange} name='useremail' />

                <input type="submit" />

                {/* {JSON.stringify(input)} */}



            </form>
        </div>
    )
}

export default Form1
