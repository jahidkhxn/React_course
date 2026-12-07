import Button from "../Button/Button"
import useMyData from "./Godown"


const Borrower = () =>{

    const {name, age, City, showData } = useMyData()

    return (
        <>
        <div>

            <label htmlFor="">Name:</label> <br />
            <input type="text" /> <br />
            <label htmlFor="">Age:</label> <br />
            <input type="number" /> <br />
            <label htmlFor="">City:</label> <br />
            <input type="text" /> <br />
            <label htmlFor="">Password:</label> <br />
            <input type="password" name="" id="" /> <br />
            <label htmlFor=""><input type="checkbox" name="" id=""  />I agree to the {" "}<a href="#">terms & Condtions</a>{" "}the{" "} <a href="#">Privacy Policy</a></label> <br />

            <button onClick={()=> showData()}>Submit </button>
            
        </div>
        </>
    )
}

export default Borrower