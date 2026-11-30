import { createContext, useContext } from "react";

export const MyData = createContext({
    name: "Jahid Khan",
    age: 20,
    City: "New Delhi",
    updateName:()=>{},
    updateAge:()=>{},
    updateCity:()=>{}
})

export const MyProvider = MyData.Provider

export default function useMyData(){
    return useContext(MyData)
}