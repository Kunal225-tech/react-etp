// import { useState } from "react";
// function App(){
//   const[type,setType]=useState("Ordinary");
//   const [quantity,setQuantity]=useState(1);
//   return (
//     <>
//     <div className="App">
//       <select name="" id="" onChange={(e) => setType(e.target.value)}>
//         <option value="Ordinary">Ordinary</option>
//         <option value="Premium">Premium</option>
//         <option value="Deluxe">Deluxe</option>
//       </select>
//       <input type="number" value={quantity} min={0}  onChange={(e) => setQuantity(parseInt(e.target.value))} />
//     </div>
//     {type==="Ordinary" && <h1>Total Cost = {150 * quantity}</h1>}
//     {type==="Premium" && <h1>Total Cost = {200 * quantity}</h1>}
//     {type==="Deluxe" && <h1>Total Cost = {250 * quantity}</h1>}
//     <h1>Bus Type: {type}</h1>
//     <h2>Quantity: {quantity}</h2>
//     </>
//   )
// }
// export default App;


// import {useState } from "react";
// function App(){
//   const[title,setTitle]=useState("React");
//   const[subject,setSubject]=useState("ReactJS");
//   const[completed,setCompleted]=useState(false);
//   const[tasks,setTasks]=useState([]);
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setTasks(prevTasks => [...prevTasks, {title,subject,completed}]);
//     setTitle("React");
//     setSubject("ReactJS");
//     setCompleted(false);
//   }
//   const pending = tasks.filter(task => !task.completed).length;
//   return(
//     <>
//     <h1>Student Task Management</h1>
//     {tasks.map((task,index)=>(
//       <div key={index}>
//         <h2>Task {index + 1}</h2>
//         <p>Title: {task.title}</p>
//         <p>Subject: {task.subject}</p>
//         <p>Completed: {task.completed ? "Yes" : "No"}</p>
//       </div>
//     ))}
//     <h1>Add Task</h1>
//     <form onSubmit={handleSubmit}>
//       <label htmlFor="title">Title:</label>
//       <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
//       <label htmlFor="subject">Subject:</label>
//       <input type="text" id="subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
//       <label htmlFor="completed">Completed:</label>
//       <input type="checkbox" id="completed" checked={completed} onChange={(e) => setCompleted(e.target.checked)} />
//       <button type="submit">Add Task</button>
//     </form>
//     <h2>Pending Tasks: {pending}</h2>
//     </>
//   )
// }
// export default App;

// import { useState, useEffect } from "react";
// function App() {
//   const statuses = [
//     "Order Received",
//     "Processing",
//     "Dispatched",
//     "Delivered"
//   ];
//   const [index, setIndex] = useState(0);
//   useEffect(() => {
//     if (index === 3) return;
//     const timer = setInterval(() => {
//       setIndex(prev => prev + 1);
//     }, 4000);
//     return () => clearInterval(timer);
//   }, [index]);

//   useEffect(() => {
//     document.title = statuses[index];
//   }, [index]);

//   return (
//     <div>
//       <h1>Delivery Tracking</h1>
//       <h2>{statuses[index]}</h2>
//     </div>
//   );
// }

// export default App;



//CONTEXT HOOK - 

// import { createContext, useContext, useState } from "react";

// const CourseContext = createContext();

// // Provider
// function CourseProvider({ children }) {
//   const [selected, setSelected] = useState([]);

//   function addCourse(course) {
//     if (!selected.some(c => c.id === course.id)) {
//       setSelected([...selected, course]);
//     }
//   }

//   function removeCourse(id) {
//     setSelected(selected.filter(c => c.id !== id));
//   }

//   return (
//     <CourseContext.Provider value={{ selected, addCourse, removeCourse }}>
//       {children}
//     </CourseContext.Provider>
//   );
// }

// const courses = [
//   { id: 1, name: "React JS", credits: 4 },
//   { id: 2, name: "Java", credits: 3 },
//   { id: 3, name: "DBMS", credits: 4 },
//   { id: 4, name: "Operating Systems", credits: 3 }
// ];

// // 1. Course List
// function CourseList() {
//   const { addCourse } = useContext(CourseContext);

//   return (
//     <div>
//       <h2>Course List</h2>
//       {courses.map(course => (
//         <p key={course.id}>
//           {course.name} - {course.credits} Credits
//           <button onClick={() => addCourse(course)}>Add</button>
//         </p>
//       ))}
//     </div>
//   );
// }

// // 2. Selected Courses
// function SelectedCourses() {
//   const { selected, removeCourse } = useContext(CourseContext);

//   return (
//     <div>
//       <h2>Selected Courses</h2>

//       {selected.map(course => (
//         <p key={course.id}>
//           {course.name}
//           <button onClick={() => removeCourse(course.id)}>
//             Remove
//           </button>
//         </p>
//       ))}
//     </div>
//   );
// }

// // 3. Registration Summary
// function RegistrationSummary() {
//   const { selected } = useContext(CourseContext);

//   const totalCredits = selected.reduce(
//     (sum, course) => sum + course.credits, 0
//   );

//   return (
//     <div>
//       <h2>Registration Summary</h2>
//       <p>Total Courses: {selected.length}</p>
//       <p>Total Credits: {totalCredits}</p>
//     </div>
//   );
// }
// // Main App
// function App() {
//   return (
//     <CourseProvider>
//       <CourseList />
//       <SelectedCourses />
//       <RegistrationSummary />
//     </CourseProvider>
//   );
// }

// export default App;




import { useState, useEffect } from "react";

// Custom Hook
function useLocalStorage() {
  const [notes, setNotes] = useState(
    JSON.parse(localStorage.getItem("notes") || "[]")
  );
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  return [notes, setNotes];
}

function App() {
  const [notes, setNotes] = useLocalStorage();
  const [text, setText] = useState("");

  function addNote() {
    if (text.trim() === "") return;

    setNotes([...notes, { text, important: false }]);
    setText("");
  }

  return (
    <div>
      <h1>My Notes</h1>

      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Enter note"
      />

      <button onClick={addNote}>Add</button>

      <h3>Total Notes: {notes.length}</h3>

      <h3>
        Important Notes: {notes.filter(n => n.important).length}
      </h3>

      {notes.map((note, i) => (
        <div key={i}>
          <p>{note.text}</p>

          <button onClick={() => {
            setNotes(notes.map((n, index) =>
              index === i ? { ...n, important: !n.important } : n
            ));
          }}>
            {note.important ? "Unmark" : "Important"}
          </button>

          <button onClick={() => {
            setNotes(notes.filter((n, index) => index !== i));
          }}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
