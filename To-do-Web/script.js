
        const inputBox = document.getElementById("input-box");
        const listContainer = document.getElementById("list-container");

        /**
         * Adds a new task item to the list.
         */
        function addTask() {
            const taskText = inputBox.value.trim();
            if (taskText === '') {
                // Use a simple console log instead of alert()
                console.error("TASK_ERROR: Input field is empty.");
                return;
            }

            // 1. Create the new list item
            let li = document.createElement("li");
            li.innerHTML = `<span class="task-text">${taskText}</span>
                            <input type="text" class="edit-input" value="${taskText}" />
                            <div class="actions">
                                <span class="edit-btn" onclick="startEdit(this)">[EDIT]</span>
                                <span class="delete-btn">&times;</span>
                            </div>
                            <span class="save-btn" onclick="saveEdit(this)">SAVE</span>`;
                            
            listContainer.appendChild(li);
            
            // 2. Clear input and save
            inputBox.value = "";
            saveData();
        }

        /**
         * Toggles the 'checked' class, handles clicks on edit/delete/save buttons.
         */
        listContainer.addEventListener("click", function(e) {
            const target = e.target;
            const li = target.closest('li');

            if (!li) return;

            if (target.classList.contains("task-text") || (target.tagName === "LI" && !li.classList.contains('editing'))) {
                // Toggle task completion status
                li.classList.toggle("checked");
                saveData();
            } else if (target.classList.contains("delete-btn")) {
                // Delete task
                li.remove();
                saveData();
            }
            // Edit and Save functions are handled by inline onclick for simpler DOM manipulation
        }, false);


        /**
         * NEW FUNCTION: Initiates the inline editing mode for a task.
         * @param {HTMLElement} editButton The clicked [EDIT] button element.
         */
        function startEdit(editButton) {
            const li = editButton.closest('li');
            const taskTextSpan = li.querySelector('.task-text');
            const editInput = li.querySelector('.edit-input');

            // 1. Enter editing mode
            li.classList.add('editing');
            
            // 2. Sync current text to the input field and focus
            editInput.value = taskTextSpan.textContent;
            editInput.style.display = 'block';
            editInput.focus();

            // 3. Show the SAVE button
            li.querySelector('.save-btn').style.display = 'block';
            
            // Allow pressing Enter to save
            editInput.onkeypress = function(e) {
                if (e.key === 'Enter') {
                    saveEdit(li.querySelector('.save-btn'));
                }
            };

            saveData(); // Optional: Save state of active editing (though not strictly necessary for simple app)
        }

        /**
         * NEW FUNCTION: Saves the edited task content and exits editing mode.
         * @param {HTMLElement} saveButton The clicked SAVE button element.
         */
        function saveEdit(saveButton) {
            const li = saveButton.closest('li');
            const taskTextSpan = li.querySelector('.task-text');
            const editInput = li.querySelector('.edit-input');
            
            const newText = editInput.value.trim();

            if (newText === '') {
                // Prevent saving empty task. Could add a modal warning here.
                console.error("SAVE_ERROR: Task cannot be empty.");
                return;
            }

            // 1. Update the visible task text
            taskTextSpan.textContent = newText;

            // 2. Exit editing mode
            li.classList.remove('editing');
            editInput.style.display = 'none';
            li.querySelector('.save-btn').style.display = 'none';

            // 3. Clean up the enter handler
            editInput.onkeypress = null;

            // 4. Save the updated list
            saveData();
        }


        /**
         * Saves the current state of the list container to the browser's Local Storage.
         */
        function saveData() {
            localStorage.setItem("chronoTaskData", listContainer.innerHTML);
        }

        /**
         * Retrieves and displays the saved tasks from Local Storage when the page loads.
         */
        function showTask() {
            const savedData = localStorage.getItem("chronoTaskData");
            if (savedData) {
                listContainer.innerHTML = savedData;
            }
        }

        // Initialize the app by loading saved tasks
        window.onload = showTask;
   