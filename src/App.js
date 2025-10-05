import './App.css';
import { useState, useEffect } from 'react';
import {
  collection, doc, addDoc, getDocs, deleteDoc, updateDoc, onSnapshot
} from 'firebase/firestore';
import { db } from './firebase';

function App() {
  const [newTodo, setNewTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");
  const todosRef = collection(db, "todos");

  // Read
  useEffect(() => {
    onSnapshot(todosRef, (snapshot) => {
      const items = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setTodos(items);
    });
  }, []);

  // Create
  const createTodo = async (e) => {
    document.getElementById("inputField").value = "";
    e.preventDefault();
    if (!newTodo.trim()) return;
    await addDoc(todosRef, { text: newTodo });
    setNewTodo("");
  }

  // Delete
  const deleteTodo = async (id) => {
    await deleteDoc(doc(db, "todos", id));
  };

  // Update
  const saveUpdate = async (id) => {
    await updateDoc(doc(db, "todos", id), {text: editText});
    setEditId(null);
    setEditText("");
  }

  return (
    <div className="App">
      <header className="App-header">
        <ul>
          {todos.map((todo) => (
            <li>
              {editId === todo.id ? (
                <>
                  <input type="text" value={editText} onChange={(e) => setEditText(e.target.value)}/> <button
                    onClick={
                      () => saveUpdate(todo.id)
                    }>Save</button> <button
                      onClick={
                        () => {
                          setEditId(null); setEditText("");
                        }
                      }>Cancel</button>
                </>
              ) : (
                <>
                  {todo.text} <button onClick={() => { setEditId(todo.id); setEditText(todo.text) }}>✏️</button> <button onClick={() => deleteTodo(todo.id)}>🗑️</button>
                </>
              )}
            </li>
          ))}
        </ul>
        <input id="inputField" type="text" onChange={e => setNewTodo(e.target.value)} />
        <button onClick={createTodo}>Create</button>
      </header>
    </div>
  );
}

export default App;
