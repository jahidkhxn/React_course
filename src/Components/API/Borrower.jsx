import Button from "../Button/Button"
import useMyData from "./Godown"


const Borrower = () =>{

    const {name,age,city,updateName,updateAge,updateCity} = useMyData()

    return (
        <>
        <div>

            <h1>Name: {name}</h1>
            <h1>Age: {age}</h1>
            <h1>City: {city}</h1>

            <button onClick={()=> updateName('Jahid Khan')}>Update name</button>
            <button onClick={()=> updateAge(20)}>Update name</button>
            <button onClick={()=> updateCity('New Delhi')}>Update name</button>
        </div>
        </>
    )
}

export default Borrower