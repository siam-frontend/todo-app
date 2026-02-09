const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("todoList");

addBtn.addEventListener("click", addTodo);

function addTodo() {
  if (input.value === "") {
    alert("Please enter a task");
    return;
  }

  const li = document.createElement("li");
    li.innerHTML = `<span>${input.value}</span> <button class="delete-btn">Delete</button>`;

  // Complete task
  li.querySelector("span").addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  // Delete task
  li.querySelector(".delete-btn").addEventListener("click", () => {
    li.remove();
  });

  list.appendChild(li);
  input.value = "";
}
input.addEventListener("keydown", function(e) {
  if (e.ctrlKey && e.key === "Enter") {
    addTodo();
  }
});

