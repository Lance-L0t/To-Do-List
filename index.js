let addButton = document.getElementById('add-button');
let textbox = document.getElementById('textbox');
let taskPage = document.querySelector('.tasks')

localStorage.getItem('storedTask');

console.log(localStorage.getItem('storedTask'));
function addTask()
{
    let task = textbox.value;

    let container = document.createElement('div');
    container.setAttribute('id','container');

    let firstTask = document.createElement('h3');
    let deleteKey = document.createElement('button');
    let checkBox = document.createElement('input');
    checkBox.type = 'checkbox';

    checkBox.setAttribute('id' , 'checkbox');
    taskPage.append(container);
    container.append(checkBox);
    localStorage.setItem('storedTask' , container.textContent);
    firstTask.textContent = task;
    container.append(firstTask);
    textbox.value = "";
    
    deleteKey.textContent = 'Delete';
    container.append(deleteKey);
    deleteKey.setAttribute('id', 'remove');
    deleteKey.addEventListener('click', deleteTask);

    checkBox.addEventListener('click' , clearedTask);

    
    function clearedTask()
    {
        if (checkBox.checked == true) {
            firstTask.style.textDecoration = 'line-through';
        }else{
            firstTask.style.textDecoration = 'none';
        }
    }

    function deleteTask()
    {
        taskPage.removeChild(container);
    }

}

addButton.addEventListener('keydown', function(event)
{
    if (event.key === 'Enter') {
        addTask();
    }
})