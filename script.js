let todos;
if (localStorage.getItem("todos")) {
  todos = JSON.parse(localStorage.getItem("todos"));
  updateDisplay();
} else {
  todos = [];
}
function getTodo(event) {
  if (document.getElementById("todo-input").value === "") {
    alert("Please enter a todo");
    return false;
  }
  todos.push(document.getElementById("todo-input").value);
  updateDisplay();
  document.getElementById("todo-input").value = "";
  event.preventDefault();
}
function removeTodo(index) {
  todos.splice(index, 1);
  updateDisplay();
}
function updateDisplay() {
  document.getElementById("todo-container").innerHTML = "";
  todos.map((todo, index) => {
    const todoDiv = document.createElement("div");
    const p = document.createElement("p");
    p.innerText = todo;
    const del = document.createElement("button");
    del.innerText = "❌";
    del.addEventListener("click", () => removeTodo(index));
    todoDiv.appendChild(p);
    todoDiv.appendChild(del);
    document.getElementById("todo-container").appendChild(todoDiv);
  });
  localStorage.setItem("todos", JSON.stringify(todos));
}
