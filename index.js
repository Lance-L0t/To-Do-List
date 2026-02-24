let addButton = document.getElementById('add-button');
let textbox = document.getElementById('textbox');
let taskPage = document.querySelector('.tasks');
let inputContainer = document.querySelector('.text');
let message = document.createElement('div');


localStorage.getItem('storedTask');

console.log(localStorage.getItem('storedTask'));

function errorMessage() {
    message.textContent = "Enter a task to continue...";
    message.style.color = 'red';
    message.style.fontWeight = '500';
    inputContainer.append(message);

    textbox.addEventListener('focus', function(){
        message.remove()
    })
}


function addTask() {

    if (textbox.value == "") {
        errorMessage();

    }

    else {
        let task = textbox.value;

        let container = document.createElement('div');
        container.setAttribute('id', 'container');

        let firstTask = document.createElement('h3');
        let deleteKey = document.createElement('button');
        let checkBox = document.createElement('input');
        checkBox.type = 'checkbox';

        checkBox.setAttribute('id', 'checkbox');
        taskPage.append(container);
        container.append(checkBox);
        localStorage.setItem('storedTask', container.textContent);
        firstTask.textContent = task;
        container.append(firstTask);
        textbox.value = "";

        deleteKey.textContent = 'Delete';
        container.append(deleteKey);
        deleteKey.setAttribute('id', 'remove');
        deleteKey.addEventListener('click', deleteTask);

        checkBox.addEventListener('click', clearedTask);


        function clearedTask() {
            if (checkBox.checked == true) {
                firstTask.style.textDecoration = 'line-through';
            } else {
                firstTask.style.textDecoration = 'none';
            }
        }

        function deleteTask() {
            taskPage.removeChild(container);
        }
    }


}


document.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        if (textbox.value == "") {
            errorMessage();
        } else {
            addTask();
        }
    }
})