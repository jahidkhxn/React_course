import { useState } from "react";
import { MyProvider } from "./Godown";
import Borrower from "./Borrower";

function MeraApp(){

    const [name, setName] = useState()
    const [age, setAge] = useState()
    const [city, setCity] = useState()
    const [data, setData] = useState()
    

    return(
        <MyProvider value={{}}>
            <Borrower />
        </MyProvider>
    )
}

export default MeraApp