let alarmSound = new Audio("alarm.mp3");

function addTask() {
    let taskInput = document.getElementById("taskInput");
    let timeInput = document.getElementById("timeInput");

    let taskText = taskInput.value.trim();
    let alarmTime = timeInput.value;

    if (taskText === "" || alarmTime === "") {
        alert("Please enter a task and time!");
        return;
    }

    let li = document.createElement("li");

    let taskSpan = document.createElement("span");
    taskSpan.textContent = taskText;

    let timeSpan = document.createElement("span");
    timeSpan.className = "time";
    timeSpan.textContent = alarmTime;

    let delBtn = document.createElement("button");
    delBtn.textContent = "✖";
    delBtn.className = "delete-btn";
    delBtn.onclick = () => li.remove();

    li.appendChild(taskSpan);
    li.appendChild(timeSpan);
    li.appendChild(delBtn);

    document.getElementById("taskList").appendChild(li);

    checkAlarm(taskText, alarmTime);

    taskInput.value = "";
    timeInput.value = "";
}

// Alarm Checker
function checkAlarm(task, alarmTime) {
    setInterval(() => {
        let now = new Date();
        let currentTime = now.toTimeString().slice(0, 5);

        if (currentTime === alarmTime) {
            alarmPop(task);
            alarmSound.play();
        }
    }, 1000);
}

// Custom Popup Alert
function alarmPop(task) {
    const div = document.createElement("div");
    div.className = "alarm-popup";
    div.innerHTML = `<p>⏰ Reminder: <strong>${task}</strong></p>`;

    document.body.appendChild(div);

    setTimeout(() => {
        div.remove();
    }, 4000);
}
