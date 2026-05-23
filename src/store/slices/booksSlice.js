import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API = "http://localhost:3001";

// Thunk - carica tutti i libri
export const fetchBooks = createAsyncThunk("books/fetchAll", async () => {
  const res = await fetch(`${API}/books`);
  return res.json();
});

// Thunk - aggiungi libro
export const addBook = createAsyncThunk("books/add", async (book) => {
  const res = await fetch(`${API}/books`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(book),
  });
  return res.json();
});

// Thunk - modifica libro
export const updateBook = createAsyncThunk("books/update", async (book) => {
  const res = await fetch(`${API}/books/${book.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(book),
  });
  return res.json();
});

// Thunk - elimina libro
export const deleteBook = createAsyncThunk("books/delete", async (id) => {
  await fetch(`${API}/books/${id}`, { method: "DELETE" });
  return id;
});

const booksSlice = createSlice({
  name: "books",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBooks.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchBooks.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchBooks.rejected, (state) => {
        state.loading = false;
        state.error = "Error loading books";
      })
      .addCase(addBook.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateBook.fulfilled, (state, action) => {
        const index = state.items.findIndex((b) => b.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(deleteBook.fulfilled, (state, action) => {
        state.items = state.items.filter((b) => b.id !== action.payload);
      });
  },
});

export default booksSlice.reducer;
