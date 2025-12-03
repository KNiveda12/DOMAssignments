const taskInput = document.getElementById("taskInput");
    const searchInput = document.getElementById("searchInput");
    const taskList = document.getElementById("taskList");

    
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    renderTasks();

    
    function addTask() {
      const text = taskInput.value.trim();
      if (!text) {
        alert("Task cannot be empty!");
        return;
      }

      const task = {
        id: Date.now(), // unique ID
        text: text,
        completed: false
      };

      tasks.push(task);
      saveTasks();
      renderTasks();
      taskInput.value = "";
    }

    
    function renderTasks() {
      taskList.innerHTML = "";
      tasks.forEach(task => {
        const li = document.createElement("li");
        li.className = task.completed ? "completed" : "";

        const span = document.createElement("span");
        span.textContent = task.text;
        span.className = "task-text";
        span.onclick = () => toggleComplete(task.id);

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.onclick = () => removeTask(task.id);

        li.appendChild(span);
        li.appendChild(removeBtn);
        taskList.appendChild(li);
      });
    }

    
    function toggleComplete(id) {
      tasks = tasks.map(task => 
        task.id === id ? {...task, completed: !task.completed} : task
      );
      saveTasks();
      renderTasks();
    }

    
    function removeTask(id) {
      tasks = tasks.filter(task => task.id !== id);
      saveTasks();
      renderTasks();
    }

    
    function saveTasks() {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    
    function searchTasks() {
      const query = searchInput.value.toLowerCase();
      Array.from(taskList.children).forEach(li => {
        const text = li.querySelector(".task-text").textContent.toLowerCase();
        li.classList.toggle("hidden", !text.includes(query));
      });
    }