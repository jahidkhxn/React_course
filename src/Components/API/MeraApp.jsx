import { useState } from "react";
import { MyProvider } from "./Godown";
import Borrower from "./Borrower";

function MeraApp(){

    const [name,setName] = useState('Sanjeev Sir')
    const [age,setAge] = useState(25)
    const [city,setCity] = useState('Mumbai')
    
    const updateName = (newName)=> setName(newName)
    const updateAge = (newAge)=> setAge(newAge)
    const updateCity = (newCity)=> setCity(newCity)

    return(
        <MyProvider value={{name,age,city,updateAge,updateCity,updateName}}>
            <Borrower />
        </MyProvider>
    )
}

export default MeraApp