let task_list = [];//This list will contain all the tasks the user enters


const todoInput = document.querySelector('#todoInput');
const displayList = document.getElementById('todoList');

//Loading previous Tasks
function loadTasks() {
  let tasks = localStorage.getItem('list');
  tasks = JSON.parse(tasks);

let i = 0;
  tasks.forEach(task => {
    i++;
    const deleteBtn = document.createElement('button');
    const listItem = document.createElement('li');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    const taskDetails = document.createElement('span');

    console.log(tasks.taskName);

    //Assign each tag with a class
    listItem.className = 'todo-item';
    taskDetails.className = 'todo-text';
    deleteBtn.className = 'delete-btn';

    if (task.taskName != '') {
      taskDetails.textContent = task.taskName;
      deleteBtn.innerHTML = `<i class="fa fa-trash-o" style="font-size:36px"></i>`;

      //Displaying the task items
      displayList.append(listItem);
      listItem.append(checkbox);
      listItem.append(taskDetails);
      listItem.append(deleteBtn);
    } else {
      console.log('Empty');
    }

function deleteTask() {
    // 1. Find the index of the item that matches the text
    if(task_list != []){
const index = tasks.findIndex(item => item.taskName === listItem.textContent);
    // 2. If found (index isn't -1), remove it from the array
    if (index !== -1) {
      tasks.splice(index, 1);
      // 3. Remove the element from the DOM
      listItem.remove();
    }
    }else{
      const index = task_list.findIndex(item => item.taskName === listItem.textContent);
    // 2. If found (index isn't -1), remove it from the array
    if (index !== -1) {
      task_list.splice(index, 1);
      // 3. Remove the element from the DOM
      listItem.remove();
    }}

  }


    deleteBtn.addEventListener('click', deleteTask);

    checkbox.addEventListener('change', function () {
    taskDetails.style.textDecoration = 'line-through';
    task_list.isComplete = true;
    return true;
  })
})};
window.addEventListener('load', loadTasks());


//Adding tasks to the array
function addTask() {
  let taskItem = todoInput.value;//Value gotten from the user
  const taskObject = {
    taskName: taskItem,
    isComplete: false
  }
  task_list.push(taskObject);
  taskItem = "";
  displayTasks();
  storeTasks();
}

function displayTasks() {

  const listItem = document.createElement('li');
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  const taskDetails = document.createElement('span');
  const deleteBtn = document.createElement('button');
  //Get input from the array objects

  listItem.remove();
  for (let i = 0; i < task_list.length; i++) {

    //Assign each tag with a class
    listItem.className = 'todo-item';
    taskDetails.className = 'todo-text';
    deleteBtn.className = 'delete-btn';



    const task = task_list[i];
    if (task.taskName != '') {
      taskDetails.textContent = task_list[i].taskName;
      deleteBtn.innerHTML = `<i class="fa fa-trash-o" style="font-size:36px"></i>`;

      //Displaying the task items
      displayList.append(listItem);
      listItem.append(checkbox);
      listItem.append(taskDetails);
      listItem.append(deleteBtn);
    } else {
      console.log('empty value');
    }

  }

  //Deleting item from array and DOM
  function deleteTask() {
    // 1. Find the index of the item that matches the text
    const index = task_list.findIndex(item => item.taskName === listItem.textContent);
    // 2. If found (index isn't -1), remove it from the array
    if (index !== -1) {
      task_list.splice(index, 1);
      // 3. Remove the element from the DOM
      listItem.remove();
    }

    console.log(localStorage);
  }


  deleteBtn.addEventListener('click', deleteTask);

  checkbox.addEventListener('change', function () {
    taskDetails.style.textDecoration = 'line-through';
    task_list.isComplete = true;
    deleteTask();
  })

}

function storeTasks() {
  localStorage.clear();
  localStorage.setItem('list', JSON.stringify(task_list));
  console.log(localStorage);
}
