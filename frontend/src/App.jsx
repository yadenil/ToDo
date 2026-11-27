import {useState, useEffect} from 'react';
import './App.css';

const API = 'http://localhost:5000/api/todos';


function App() {
	const [todos, setTodos] = useState([]);
	const [text, setText] = useState('');
	
	
	//load the page when it first opens
	useEffect( () => {
		fetch(API)
			.then( res => res.json())
			.then( data => setTodos(data));
		}, []);
		
	//Add new todo
	const addtodo =async (e) => {
		e.preventDefault();
		if (!text.trim()) return;
		
	 	const res = await fetch(API, 
		{method:'POST',
		 headers: {'Content-Type':'application/json'}, 
		 body: JSON.stringify({text})
	});
	
		const newTodo = await res.json();
		setTodos([newTodo, ...todos]);
		setText('');
};
	
	//Toggle completed
	const toggleTodo = async(id)=>{
	
		const res = await fetch(`${API}/${id}`, {method: 'PUT'});
		const updated = await res.json();
		
		setTodos(todos.map (t => t.id === id ? updated : t));
	};
	
	//delete
	
	const deleteTodo = async (id) => {
		const res = await(fetch(`${API}/${id}`, {method: 'DELETE'}));
		
		setTodos(todos.filter(t => t.id !== id));
	};
	
	return (
		
		<div className="app">
      <h1>Fullstack Todo</h1>

      <form onSubmit={addTodo}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {todos.map(todo => (
          <li key={todo.id} className={todo.completed ? 'done' : ''}>
            <span onClick={() => toggleTodo(todo.id)}>
              {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo.id)}>×</button>
          </li>
        ))}
      </ul>
    </div>
		);
};

export default App;