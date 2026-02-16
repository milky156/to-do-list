function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if (taskText === "") {
        input.focus();
        input.style.borderColor = "#ff6b6b";
        setTimeout(() => {
            input.style.borderColor = "#e0e0e0";
        }, 1500);
        return;
    }

    const li = document.createElement("li");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";
    checkbox.style.marginRight = "12px";
    checkbox.style.cursor = "pointer";

    li.innerHTML = `
        <span class="task-text" onclick="toggleComplete(this)">
            ${escapeHtml(taskText)}
        </span>
        <button class="delete-btn" onclick="deleteTask(this)">
            <i class="fas fa-trash"></i> Delete
        </button>
    `;

    li.insertBefore(checkbox, li.firstChild);
    
    checkbox.addEventListener("change", function() {
        if (this.checked) {
            li.classList.add("completed");
        } else {
            li.classList.remove("completed");
        }
        updateTaskCount();
    });

    document.getElementById("taskList").appendChild(li);
    document.getElementById("emptyState").style.display = "none";

    input.value = "";
    input.focus();
    updateTaskCount();
}

function toggleComplete(element) {
    const li = element.parentElement;
    const checkbox = li.querySelector(".task-checkbox");
    checkbox.checked = !checkbox.checked;
    checkbox.dispatchEvent(new Event("change"));
}

function deleteTask(button) {
    const li = button.parentElement;
    li.style.animation = "fadeOut 0.3s ease-out";
    setTimeout(() => {
        li.remove();
        updateTaskCount();
        checkEmptyState();
    }, 300);
}

function updateTaskCount() {
    const taskCount = document.querySelectorAll("#taskList li").length;
    document.getElementById("taskCount").textContent = taskCount;
}

function checkEmptyState() {
    const taskList = document.getElementById("taskList");
    const emptyState = document.getElementById("emptyState");
    if (taskList.children.length === 0) {
        emptyState.style.display = "block";
    } else {
        emptyState.style.display = "none";
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Add Enter key support
document.addEventListener("DOMContentLoaded", function() {
    const input = document.getElementById("taskInput");
    input.addEventListener("keypress", function(event) {
        if (event.key === "Enter") {
            addTask();
        }
    });
    checkEmptyState();
});
