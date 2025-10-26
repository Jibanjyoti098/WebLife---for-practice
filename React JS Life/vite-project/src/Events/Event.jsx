
export default function Event(){

    function popup(name){
        alert(`Why You Clicked me😡 ${name}`)
    }

    return (
        <>
        <h1>I am Event.</h1>
        <button onClick={()=>popup("Debadatta")}>Click me</button>
        </>
    )

} 