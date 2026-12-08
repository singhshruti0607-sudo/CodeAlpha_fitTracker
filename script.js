const form = document.getElementById("fitnessForm");
const historyList = document.getElementById("historyList");

let activities = JSON.parse(
    localStorage.getItem("fitTrackData") || "[]"
);

const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
});

document.getElementById("today").textContent = today;

function saveData() {
    localStorage.setItem(
        "fitTrackData",
        JSON.stringify(activities)
    );
}

function renderApp() {
    const todayKey = new Date().toLocaleDateString("en-CA");

    const todayActivities = activities.filter(
        item => item.date === todayKey
    );

    const totalSteps = todayActivities.reduce(
        (sum, item) => sum + item.steps, 0
    );

    const totalCalories = todayActivities.reduce(
        (sum, item) => sum + item.calories, 0
    );

    const totalDuration = todayActivities.reduce(
        (sum, item) => sum + item.duration, 0
    );

    document.getElementById("steps").textContent =
        totalSteps.toLocaleString();

    document.getElementById("calories").textContent =
        totalCalories;

    document.getElementById("duration").textContent =
        totalDuration + " min";

    document.getElementById("stepsProgress").style.width =
        Math.min(totalSteps / 10000 * 100, 100) + "%";

    document.getElementById("caloriesProgress").style.width =
        Math.min(totalCalories / 500 * 100, 100) + "%";

    historyList.innerHTML = "";

    if (activities.length === 0) {
        historyList.innerHTML =
            '<p class="empty">No activities added yet.</p>';
        return;
    }

    [...activities].reverse().forEach(item => {
        const div = document.createElement("div");
        div.className = "activity-item";

        const details = document.createElement("div");
        const name = document.createElement("strong");
        name.textContent = "🏃 " + item.activity;

        const info = document.createElement("p");
        info.textContent =
            "👟 " + item.steps + " steps | 🔥 " +
            item.calories + " calories | ⏱️ " +
            item.duration + " min";

        const date = document.createElement("small");
        date.textContent = item.date;

        details.append(name, info, date);

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            activities = activities.filter(
                activity => activity.id !== item.id
            );
            saveData();
            renderApp();
        });

        div.append(details, deleteButton);
        historyList.appendChild(div);
    });
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const activity = document.getElementById("activity").value;
    const steps = Number(document.getElementById("inputSteps").value);
    const calories = Number(document.getElementById("inputCalories").value);
    const duration = Number(document.getElementById("inputDuration").value);

    if (!activity || steps < 0 || calories < 0 || duration < 0) {
        alert("Please enter valid activity details!");
        return;
    }

    const newActivity = {
        id: Date.now() + Math.random(),
        activity: activity,
        steps: steps,
        calories: calories,
        duration: duration,
        date: new Date().toLocaleDateString("en-CA")
    };

    activities.push(newActivity);

    saveData();
    renderApp();

    form.reset();

    alert("Activity added successfully!");
});

document.getElementById("resetBtn").addEventListener("click", function() {
    if (confirm("Are you sure you want to delete all fitness records?")) {
        activities = [];
        saveData();
        renderApp();
        alert("All records have been reset!");
    }
});

// Display saved activities when the app opens
renderApp();
