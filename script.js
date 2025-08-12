document.getElementById("addTaskBtn").addEventListener("click", function() {
    let taskText = document.getElementById("taskInput").value.trim();
    let taskImageFile = document.getElementById("taskImage").files[0];

    if (taskText === "" && !taskImageFile) {
        alert("Please enter a task or select an image");
        return;
    }

    let li = document.createElement("li");

    if (taskText) {
        let span = document.createElement("span");
        span.textContent = taskText;
        li.appendChild(span);
    }

    if (taskImageFile) {
        let img = document.createElement("img");
        img.src = URL.createObjectURL(taskImageFile);
        li.appendChild(img);
    }

    let removeBtn = document.createElement("button");
    removeBtn.textContent = "❌";
    removeBtn.style.background = "red";
    removeBtn.style.color = "white";
    removeBtn.style.border = "none";
    removeBtn.style.cursor = "pointer";
    removeBtn.style.marginLeft = "10px";
    removeBtn.addEventListener("click", function() {
        li.remove();
    });

    li.appendChild(removeBtn);
    document.getElementById("taskList").appendChild(li);

    document.getElementById("taskInput").value = "";
    document.getElementById("taskImage").value = "";
});