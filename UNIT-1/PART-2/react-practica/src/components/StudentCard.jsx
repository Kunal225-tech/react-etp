function StudentCard(){
    const student = {
        name: "Kunal",
        course: "React",
        rollno: 15,
    }
    return(
        <>
        <h1>Student Name: {student.name}</h1>
        <h2>Course: {student.course}</h2>
        <h3>Roll No: {student.rollno}</h3>
        </>
    )
}
export default StudentCard;