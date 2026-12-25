import  { useState } from 'react'
function Profile() {
    const [content,setConent] = useState("Home");
    return (
        <>
        <button onClick={() => setConent("Home")}>Home</button>
        <br/>
        <button onClick={() => setConent("About")}>About</button>
        <br/>
        <button onClick={() => setConent("Contact")}>Contact</button>
        <br/>
        {content === "Home" && <h1>Welcome to Home Page</h1>}
        {content === "About" && <h1>Welcome to About Page</h1>}
        {content === "Contact" && <h1>Welcome to Contact Page</h1>}
        </>
    )
}
export default Profile