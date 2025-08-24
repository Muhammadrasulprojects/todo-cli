import { readFileSync, writeFileSync, existsSync } from "fs";

const file = "todos.json";

// Reading tasks from a JSON file
function loadTodos() {
    if (!existsSync(file)) return [];
    const data = readFileSync(file, "utf-8");
    return JSON.parse(data || []);
}


// Writing tasks to a JSON file
function saveTodos(todos) {
    writeFileSync(file, JSON.stringify(todos, null, 2));
}


// Add a new task
function addTodo(text) {
    const todos = loadTodos();
    todos.push({ text });
    saveTodos(todos);
    console.log("Task added: ", text);
}

// View tasks
function listTodos() {
    const todos = loadTodos();
    if (todos.length === 0)
        console.log("No tasks!");
    else {
        todos.forEach((todo, i) => {
            console.log(i + 1 + ".", todo.text);
        });
    }
}


// Removew tasks
function removeTodo(index) {
    const todos = loadTodos();
    if (index < 1 || index > todos.length) {
        console.log("Wrong number!");
        return;
    }
    const removed = todos.splice(index - 1, 1);
    saveTodos(todos);
    console.log("Removed:", removed[0].text);
}


// Commands from the terminal
const command = process.argv[2];
const arg = process.argv[3];

if (command === "add") {
    addTodo(arg);
} else if (command === "list") {
    listTodos();
} else if (command === "remove") {
    removeTodo(Number(arg));
} else {
    console.log("Commands: add <text>, list, remove <number>");
}