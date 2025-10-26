import React, { useState } from 'react'
export default function Form3() {


  let [input, setInput] = useState({
    firstname: "",
    lastname: "",
    email: "",
    sorg: ""
  })

  let [file, setFile] = useState()



  function HandleInput(e) {
    let key = e.target.name;
    let value = e.target.value;
    setInput({ ...input, [key]: value });
  }
  console.log(input);


  function HandleFile(e) {
    let value = e.target.files[0];
    setFile(file);
    console.log(value);

  }
  console.log(file)

  function FormSubmit(e) {
    e.preventDefault();

    setInput({
      firstname: "",
      lastname: "",
      email: "",
      sorg: ""
    });

    setFile(null);
    e.preventDefault();
  }
  let Iobj = {
    border: "1px solid black",
    borderRadius:"20px",
    paddingLeft:"15px"

  }


  return (
    <div className='bg-gray-500 h-[100vh] w-[100vw] flex justify-center items-center'>
      <form action="" onSubmit={FormSubmit} className='bg-gray-300 border-2 h-[550px] w-[500px] rounded-2xl'>
        <h1 className='text-blue-600 text-3xl'>Banner Request Form</h1>

        <label htmlFor="" className='font-bold'>Name:</label>
        <br />
        <input style={Iobj} value={input.firstname} type="text" placeholder='First' onChange={HandleInput} name='firstname' className='w-[50%] h-[40px]' />
        <input style={Iobj} value={input.lastname} type="text" placeholder='Last' onChange={HandleInput} name='lastname' className='w-[50%] h-[40px]'/>

        <br />
        <label htmlFor="" className='font-bold'>Email: </label>
        <input style={Iobj} value={input.email} type="text" placeholder='Email' onChange={HandleInput} name='email' className='w-[100%] h-[40px]' />

        <br />
        <label htmlFor="" className='font-bold'>Student Organization</label>
        <br />
        <input style={Iobj} value={input.sorg} type="text" onChange={HandleInput} name='sorg' className='w-[100%] h-[40px]' />

        <br />
        <label htmlFor="" className='font-bold'>choose a size</label>
        <br />
        <input type="radio" name='a' value='34' id='"size-36x58"' />
        <label htmlFor="size-34x42">34 x 42</label>
        <br />
        <input type="radio" name='a' value='36' id="size-36x58" />
        <label htmlFor="size-36x58">36 x 58</label>

  <br />
        <br />
        <label htmlFor="" className='font-bold'>Submit PDF to be printed</label>
        <br />
        <input style={Iobj} type="file" name='filename' onChange={HandleFile} className='w-[100%] h-[40px]'/>
        <br />
        <br />
        <br />

        <input type="submit" className='bg-blue-700 rounded-2xl h-7 w-30 flex justify-center  m-auto px-2 py-0.5'    />

      </form>
    </div>
  )
}

