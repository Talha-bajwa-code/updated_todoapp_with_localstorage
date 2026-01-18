const STORAGE_KEY="todos";
const THEME_KEY="theme";

const toggleBtn=document.getElementById("themeToggle");
const form=document.getElementById("taskForm");
const input=document.getElementById("taskInput");
const submitBtn=document.getElementById("taskSubmit");
const taskContainer=document.getElementById("taskContainer");
const totalTasks=document.getElementById("totalTasks");
const formNote=document.getElementById("formNote");

const modal=document.getElementById("deleteModal");
const modalText=document.getElementById("modalText");
const confirmBtn=document.getElementById("confirmDeleteBtn");
const cancelBtn=document.getElementById("cancelDeleteBtn");
const clearAllBtn=document.getElementById("clearAllBtn");

let state={isUpdate:false,updateIndex:null,deleteIndex:null};

/* THEME */
if(localStorage.getItem(THEME_KEY)==="dark"){
  document.body.classList.add("dark");
  toggleBtn.textContent="☀️";
}
toggleBtn.onclick=()=>{
  document.body.classList.toggle("dark");
  localStorage.setItem(
    THEME_KEY,
    document.body.classList.contains("dark")?"dark":"light"
  );
  toggleBtn.textContent=document.body.classList.contains("dark")?"☀️":"🌙";
};

document.addEventListener("DOMContentLoaded",renderTodos);
form.addEventListener("submit",e=>{
  e.preventDefault();
  addOrUpdate();
});

function getTodos(){
  return JSON.parse(localStorage.getItem(STORAGE_KEY))||[];
}
function saveTodos(t){
  localStorage.setItem(STORAGE_KEY,JSON.stringify(t));
}

function renderTodos(){
  const todos=getTodos();
  taskContainer.innerHTML="";
  totalTasks.textContent=todos.length;

  todos.forEach((t,i)=>{
    taskContainer.innerHTML+=`
      <div class="task-item">
        <div class="task-content ${t.completed?"completed":""}">
          <input type="checkbox" ${t.completed?"checked":""}
          onclick="toggleComplete(${i})">
          <span>${t.text}</span>
        </div>
        <div class="task-actions">
          <button class="update-btn" onclick="editTodo(${i})">Edit</button>
          <button class="delete-btn" onclick="deleteTodo(${i})">Delete</button>
        </div>
      </div>`;
  });
}

function addOrUpdate(){
  const val=input.value.trim();
  if(!val) return;

  let todos=getTodos();
  if(state.isUpdate){
    todos[state.updateIndex].text=val;
    state.isUpdate=false;
    submitBtn.textContent="Add";
    formNote.textContent="Add a new task";
  }else{
    todos.unshift({text:val,completed:false});
  }
  saveTodos(todos);
  input.value="";
  renderTodos();
}

function editTodo(i){
  const todos=getTodos();
  input.value=todos[i].text;
  state.isUpdate=true;
  state.updateIndex=i;
  submitBtn.textContent="Update";
  formNote.textContent="Editing task";
}

function deleteTodo(i){
  state.deleteIndex=i;
  modalText.textContent="Delete this task?";
  modal.style.display="flex";
}

confirmBtn.onclick=()=>{
  let todos=getTodos();
  if(state.deleteIndex==="ALL") todos=[];
  else todos.splice(state.deleteIndex,1);
  saveTodos(todos);
  modal.style.display="none";
  renderTodos();
};

cancelBtn.onclick=()=>modal.style.display="none";

clearAllBtn.onclick=()=>{
  state.deleteIndex="ALL";
  modalText.textContent="Delete ALL tasks?";
  modal.style.display="flex";
};

function toggleComplete(i){
  let todos=getTodos();
  todos[i].completed=!todos[i].completed;
  saveTodos(todos);
  renderTodos();
}
