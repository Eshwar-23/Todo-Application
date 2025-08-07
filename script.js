let unorderListEle = document.getElementById('unorderList');
let addButtonEle = document.getElementById("addButton");
let saveButtonEle = document.getElementById("saveButton");


function getTodoListFromLocalStorage() {
    let stringifiedTodoList = localStorage.getItem("todoList");
    let parsedTodoList = JSON.parse(stringifiedTodoList);
    if (parsedTodoList === null) {
        return [];
    } else {
        return parsedTodoList;
    }
}


let todoList = getTodoListFromLocalStorage();
let todoLength = todoList.length;

saveButtonEle.onclick = function() {
    localStorage.setItem("todoList", JSON.stringify(todoList));
}


function onDelete(todoId) {
    let todoElement = document.getElementById(todoId);
    unorderListEle.removeChild(todoElement);

    let deleteElementIndex = todoList.findIndex(function(eachTodo) {
        let eachTodoId = "todo" + eachTodo.id;
        if (eachTodoId === todoId) {
            return true;
        } else {
            return false;
        }
    });
    todoList.splice(deleteElementIndex, 1);
}

function linethrough(labelId, todoId, checkboxId) {
    let labelElement = document.getElementById(labelId);
    labelElement.classList.toggle("checked");
    let todoObjectIndex = todoList.findIndex(function(eachTodo) {
        let eachTodoId = "todo" + eachTodo.id;
        if (eachTodoId === todoId) {
            return true;
        } else {
            return false;
        }
    });

    let todoObject = todoList[todoObjectIndex];
    if (todoObject.isChecked === true) {
        todoObject.isChecked = false;
    } else {
        todoObject.isChecked = true;
    }
}

function createAndAppendTodo(todo) {
    let todoId = 'todo' + todo.id;
    let checkboxId = 'checkbox' + todo.id;
    let labelId = 'label' + todo.id;
    let listEle = document.createElement("li");
    listEle.classList.add("d-flex", "flex-row", "list-container");
    listEle.id = todoId;
    unorderListEle.appendChild(listEle);
    let checkBoxEle = document.createElement("input");
    checkBoxEle.type = "checkbox";
    checkBoxEle.id = checkboxId;
    checkBoxEle.classList.add("checkbox-style");
    checkBoxEle.checked = todo.isChecked;

    checkBoxEle.onclick = function() {
        linethrough(labelId, todoId, checkboxId);
    };
    listEle.appendChild(checkBoxEle);

    let labelContainerEle = document.createElement("div");
    labelContainerEle.classList.add("d-flex", "flex-row", "label-container");
    listEle.appendChild(labelContainerEle);

    let labelEle = document.createElement("label");
    labelEle.setAttribute("for", checkboxId);
    labelEle.id = labelId;
    labelEle.textContent = todo.text;
    labelEle.classList.add("label-style");
    if (todo.isChecked === true) {
        labelEle.classList.add("checked")
    }
    labelContainerEle.appendChild(labelEle);

    let iconContainerEle = document.createElement("div");
    iconContainerEle.classList.add("icon-container");
    labelContainerEle.appendChild(iconContainerEle);

    let iconEle = document.createElement("i");
    iconEle.classList.add("fa-solid", "fa-trash", "icon-style");
    iconEle.onclick = function() {
        onDelete(todoId);
    };
    iconContainerEle.appendChild(iconEle);

}


for (let todo of todoList) {
    createAndAppendTodo(todo);
}

function onAddButton() {
    let inputEle = document.getElementById("input");
    let inputEleVal = inputEle.value;

    if (inputEleVal === "") {
        alert("Please Enter Valid Text");
        return;
    }
    todoLength = todoLength + 1;

    let newTodo = {
        text: inputEleVal,
        id: todoLength,
        isChecked: false
    };

    todoList.push(newTodo);

    createAndAppendTodo(newTodo);
    inputEle.value = "";

}

addButtonEle.onclick = function() {
    onAddButton();
}