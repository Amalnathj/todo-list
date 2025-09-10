const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask() {
  const task = taskInput.value.trim();

  if (task === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");
  li.className = "flex items-center justify-between bg-gray-100 p-2 rounded-lg";

  li.innerHTML = `
    <div class="flex items-center gap-3">
      <button onclick="toggleComplete(this)" class="text-blue-600 text-xl">✔</button>
      <span class="task-text">${task}</span>
    </div>
    <div class="flex gap-3">
      <button onclick="editTask(this)" class="text-blue-500 hover:text-blue-700">✎</button>
      <button onclick="deleteTask(this)" class="text-red-500 hover:text-red-700">🗑</button>
    </div>
  `

  taskList.appendChild(li);
  taskInput.value = ""
}




function toggleComplete(button) {
  const taskText = button.nextElementSibling;
  taskText.classList.toggle("line-through");
  taskText.classList.toggle("text-gray-500");
}
function editTask(button) {
  const taskText = button.parentElement.previousElementSibling.querySelector(".task-text");
  const newTask = prompt("Edit task:", taskText.textContent);
  if (newTask) taskText.textContent = newTask;
}





  
function deleteTask(button){
   console.log(button);
   console.log(button.closest("li"));
   let li = button.closest("li")
   li.remove()
   
   
}































