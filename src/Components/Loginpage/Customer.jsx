import useMyData from "./Store";

function Customer() {

    const {name,age,city,submitted,updateName,updateAge,updateCity,updateSubmitted} = useMyData()

    const handleSubmit = (e) => {
        e.preventDafault()

        updateName(e.target.elements.name.value)
        updateAge(e.target.elements.Age.value)
        updateCity(e.target.elements.City.value)

        updateSubmitted(true)

        e.target.reset()
    }

    return (
        <>
        <form onSubmit={handleSubmit}>
            <label>Name:</label> <br/>
            <input type="text" name="name" id=""  required/>
            <br />

            <label>Age:</label> <br/>
            <input type="number" name="age" id=""  required/>
            <br />

            <label>City:</label> <br/>
            <input type="text" name="city" id=""  required/>
            <br />

            <label>Password:</label> <br/>
            <input type="password"   required/>
            <br />

            <input type="checkbox" required />

            I agree to the 
            <a href="#">Terms & Conditions</a>
            and
            <a href="#">Privacy Policy</a>

            <br />

            <button type="submit">Submit</button>
        </form>

        {submitted && (
            <div>
                <h2>Customer Details</h2>
                
                <h3>Name: {name}</h3>
                <h3>Age: {age}</h3>
                <h3>City: {city}</h3>
            </div>
        )}
        </>
    )
}
export default Customer