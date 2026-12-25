// import { useState } from "react";
// function App() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [contact, setContact] = useState("");
//   const [qualification, setQualification] = useState("");
//   const [error, setError] = useState(false);
//   const [experience, setExperience] = useState("");
//   const [submitted, setSubmitted] = useState(false);
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!name || !email || !contact || !qualification) {
//       setError(true);
//       setSubmitted(false);
//       return;
//     }
//     if (!email.includes("@")) {
//       setError(true);
//       setSubmitted(false);
//       return;
//     }
//     setError(false);
//     setSubmitted(true);
//   }
//   return (
//     <>
//       <form onSubmit={handleSubmit}>
//         <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
//         <br />
//         <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
//         <br />
//         <input type="text" placeholder="Contact" value={contact} onChange={(e) => setContact(e.target.value)} />
//         <br />
//         <input type="text" placeholder="Qualification" value={qualification} onChange={(e) => setQualification(e.target.value)} />
//         <br />
//         <select value={experience} onChange={(e) => setExperience(e.target.value)}>
//           <option value="">Select Experience</option>
//           <option value="0-1">0-1 years</option>
//           <option value="1-3">1-3 years</option>
//           <option value="3-5">3-5 years</option>
//           <option value="5+">5+ years</option>
//         </select>
//         <button type="submit">Submit</button>
//       </form>
//       {error && <p>{error}</p>}
//       {experience && <form>
//         <input type="text" placeholder="Previous Company" />
//         <input type="text" placeholder="Previous Designation" />
//         <input type="text" placeholder="Years of Experience" />
//       </form>}
//       {submitted && (
//         <>
//           <h1>Form submitted successfully!</h1>
//           <h2>Name: {name}</h2>
//           <h2>Email: {email}</h2>
//           <h2>Contact: {contact}</h2>
//           <h2>Qualification: {qualification}</h2>
//           <h2>Experience: {experience}</h2>
//         </>
//       )}
//     </>
//   )

// }
// export default App;




// import { useRef } from "react";

// function App() {
//   const nameRef = useRef();

//   function handleSubmit(e) {
//     e.preventDefault();

//     alert(nameRef.current.value);
//   }

//   return (
//     <form onSubmit={handleSubmit}>
//       <input type="text" ref={nameRef} />

//       <button>Submit</button>
//     </form>
//   );
// }

// export default App;



// import { useState } from "react";
// import { z } from "zod";

// function App() {
//   const schema = z.object({
//     name: z.string().min(1, "Name required"),
//     email: z.string().email("Invalid email"),
//     age: z.coerce.number().min(16, "Minimum age 16"),
//     mobile: z.string().regex(/^\d{10}$/, "Enter 10 digits"),
//     subject: z.string().min(1, "Select subject")
//   });

//   const [form, setForm] = useState({
//     name: "", email: "", age: "",
//     mobile: "", subject: ""
//   });

//   const [errors, setErrors] = useState({});
//   const [msg, setMsg] = useState("");

//   function submit(e) {
//     e.preventDefault();

//     const result = schema.safeParse(form);

//     if (result.success) {
//       setErrors({});
//       setMsg("Registration Successful!");
//     } else {
//       setErrors(result.error.flatten().fieldErrors);
//       setMsg("");
//     }
//   }

//   return (
//     <form onSubmit={submit}>
//       <h2>Exam Registration</h2>

//       <input placeholder="Name"
//         onChange={e => setForm({...form, name:e.target.value})} />
//       <p>{errors.name?.[0]}</p>

//       <input placeholder="Email"
//         onChange={e => setForm({...form, email:e.target.value})} />
//       <p>{errors.email?.[0]}</p>

//       <input placeholder="Age" type="number"
//         onChange={e => setForm({...form, age:e.target.value})} />
//       <p>{errors.age?.[0]}</p>

//       <input placeholder="Mobile"
//         onChange={e => setForm({...form, mobile:e.target.value})} />
//       <p>{errors.mobile?.[0]}</p>

//       <select onChange={e => setForm({...form, subject:e.target.value})}>
//         <option value="">Select Subject</option>
//         <option>Java</option>
//         <option>DBMS</option>
//         <option>DSA</option>
//       </select>
//       <p>{errors.subject?.[0]}</p>

//       <button>Register</button>
//       <h3>{msg}</h3>
//     </form>
//   );
// }
// export default App;

import { useState } from "react";
import { z} from "zod"

function App(){
  const schema  = z.object({
    name: z.string().min(1,"Name is Required"),
    email: z.string().email("Invalid email"),
    eventName: z.string().min(5,"Event Name is Required"),
    rating: z.coerce.number().min(1,"Rating is Required"),
    comments: z.string().max(250,"Comments Max of 250")
  })
  const [form,setForm] = useState({
    name: "",email: "",eventName: "",rating: "",comments: ""
  })
  const[error,setError] = useState({});
  const[msg,setMsg] = useState("");
  function submit(e){
    e.preventDefault();
    const result = schema.safeParse(form);
    if(result.success){
      setError({});
      setMsg("Feedback Submitted Successfully");
    }else{
      setError(result.error.flatten().fieldErrors);
      setMsg("");
    }
  }
  function handleReset(){
    setForm({name: "",email: "",eventName: "",rating: "",comments: ""});
    setError({});
    setMsg("");
  }
  return(
    <form onSubmit={submit}>
      <h2>Event Feedback</h2>
      <input placeholder="Name" onChange={e=>setForm({...form,name:e.target.value})}/>
      <p>{error.name?.[0]}</p>

      <input placeholder="Email" onChange={e=>setForm({...form,email:e.target.value})}/>
      <p>{error.email?.[0]}</p>

      <input placeholder="Event Name" onChange={e=>setForm({...form,eventName:e.target.value})}/>
      <p>{error.eventName?.[0]}</p>

      <input placeholder="Rating" type="number" onChange={e=>setForm({...form,rating:e.target.value})}/>
      <p>{error.rating?.[0]}</p>

      <textarea placeholder="Comments" onChange={e=>setForm({...form,comments:e.target.value})}/>
      <p>{error.comments?.[0]}</p>
      <p>Remaining:{250 - form.comments.length}</p>

      <button onClick={submit}>Submit</button>
      <button onClick={handleReset}>Reset</button>
      <h3>{msg}</h3>
    </form>
  )
}
export default App;
