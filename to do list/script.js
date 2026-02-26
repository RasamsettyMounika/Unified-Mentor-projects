var input = document.getElementById("taskInput");
var addBtn = document.getElementById("addBtn");
var list = document.getElementById("taskList");

addBtn.onclick = function () {

    var task = input.value.trim();

    if (task === "") {
        alert("Please enter a task.");
        return;
    }

    var li = document.createElement("li");

    var taskText = document.createElement("span");
    taskText.innerText = task;
    li.appendChild(taskText);

    // ===== Edit Button =====
    var editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.className = "edit";

    editBtn.onclick = function () {

        if (editBtn.innerText === "Edit") {

            var editInput = document.createElement("input");
            editInput.type = "text";
            editInput.value = taskText.innerText;
            editInput.style.flex = "1";
            editInput.style.marginRight = "5px";

            li.replaceChild(editInput, taskText);
            editBtn.innerText = "Save";

        } else {

            var newValue = li.querySelector("input").value.trim();

            if (newValue === "") {
                alert("Task cannot be empty.");
                return;
            }

            taskText.innerText = newValue;
            li.replaceChild(taskText, li.querySelector("input"));
            editBtn.innerText = "Edit";
        }
    };

    // ===== Delete Button =====
    var delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.className = "delete";

    delBtn.onclick = function () {
        li.remove();
    };

    li.appendChild(editBtn);
    li.appendChild(delBtn);

    list.appendChild(li);

    input.value = "";
};