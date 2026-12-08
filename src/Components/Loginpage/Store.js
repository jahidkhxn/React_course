import { createContext, useContext } from "react";

export const MyData = createContext({
    name: "",
    age: "",
    city: "",
    submitted: false,
    updateName: () => {},
    updateAge: () => {},
    updateCity: () => {},
    udpateSubmitted: () => {}
})

export const MyProvider = MyData.Provider

export default function useMyData() {
    return useContext(MyData)
}