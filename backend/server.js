const express = require('express');
const cors  = require('cors');
const Database = require('better-sqlite3');


const app = express();
const db = new Database('todos.db')

// #middleware 

app.use(express.json())
app.use(cors())

// #Database

db.exec(`CREATE TABLE IF NOT EXISTS todos (id INTEGER PRIMARY KEY AUTOINCREMENT, text TEXT NOT NULL, completed INTEGER DEFAULT 0)`)

// #CREATE
app.post('api/todos', (req,res) => 
	{
		const {text} = req.body
		if (!text) return res.status(400).json({error:'text is required'});
		
		const result = db.prepare('INSERT INTO todos (text) VALUES(?)').run(text);
		
		const newToDo = db.prepare('SELECT * FROM todos WHERE id = ?').get(result.lastInsertRowid);
		
		res.status(201).json(newTodo);
	}
	
);

// #GET/READ_All
app.get( 'api/todos', (req,res) => 
	{
	   const todos = db.prepare('SELECT * FROM todos ORDER BY id DESC').all();
	   res.json(todos);
	}
);

// #PUT_toggle_completed
 
app.put('/api/todos/:id' , (req,res) => 

	{
		const {id} = req.params;
		const todo = db.prepare('SELECT * FROM todos WHERE id = ?').get(id);
		if (!todo) return res.status(400).json({error: 'todo not found'});
		
		const newstatus = todo.completed ? 0 : 1;
		db.prepare('UPDATE todo SET completed = ? WHERE id = ?').run(newStatus, id);
		const update = db.prepare('SELECT * FROM todo WHERE id = ?').get(id);
		res.json(updated);
});

// #DELETE 

app.delete('api/todos/:id', (req, res) => 
	{
		const {id} = req.params;
		db.prepare('DELETE FROM todos WHERE id = ?').run(id);
		res.json({message: 'Deleted'});
	
});



const PORT = 5000
app.listen(PORT, () => {
	console.log(`Backend running on http://localhost:${PORT}`);
	});



