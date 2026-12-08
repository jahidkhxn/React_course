import { useState } from "react";
import { MyProvider } from "./Store";
import Customer from "./Customer"

function Myapp() {
    const [name, setName] = useState("")
    const [age, setAge] = useState("")
    const [city, setCity] = useState("")
    const [submitted, setSubmitted] = useState(false)

    const updateName = (newName) => setName(newName)
    const updateAge = (newAge) => setAge(newAge)
    const updateCity = (newCity) => setCity(newCity)

    const updateSUbmitted = (value) => setSubmitted(value)

    return (
        <MyProvider value={{name,age,city,submitted,updateName,updateAge,updateCity,updateSUbmitted}}>
            <Customer />
        </MyProvider>
    )
}

export default Myapp