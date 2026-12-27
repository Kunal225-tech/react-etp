import { createSlice } from "@reduxjs/toolkit";
const bookSlice = createSlice({
    name: "book",
    initialState: [
        { id: 1, title: "Java", author: "James", available: true },
        { id: 2, title: "React", author: "John", available: false }
    ],
    reducers: {
        addBook: (state,action) => {
            state.push(action.payload)
        },
        removeBook: (state,action) => {
            return state.filter(book => book.id !== action.payload)
        },
        issueBook: (state,action) => {
            const book = state.find(book => book.id === action.payload);
            if(book){
                book.available = false;
            }
        },
        returnBook: (state,action) => {
            const book = state.find(book => book.id === action.payload);
            if(book){
                book.available = true;
            }
        }
    }
})
export const { addBook, removeBook, issueBook, returnBook } = bookSlice.actions;
export default bookSlice.reducer;