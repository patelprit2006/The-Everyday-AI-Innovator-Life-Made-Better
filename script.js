
/* =========================
   TASK MANAGER
========================= */

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    let taskInput = document.getElementById("taskInput").value;

    if (taskInput === "") {
        alert("Enter task");
        return;
    }

    tasks.push(taskInput);
    saveTasks();
    displayTasks();

    document.getElementById("taskInput").value = "";
}

function displayTasks() {
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        taskList.innerHTML += `
        <li>
            ${task}
            <button onclick="deleteTask(${index})">Delete</button>
        </li>
        `;
    });
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    displayTasks();
}

displayTasks();


/* =========================
   FINANCE TRACKER
========================= */

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function addExpense() {
    let amount = Number(document.getElementById("expenseInput").value);

    if (!amount) {
        alert("Enter amount");
        return;
    }

    expenses.push(amount);
    saveExpenses();
    displayExpenses();

    document.getElementById("expenseInput").value = "";
}

function displayExpenses() {
    let expenseList = document.getElementById("expenseList");
    let total = 0;

    expenseList.innerHTML = "";

    expenses.forEach((expense) => {
        total += expense;
        expenseList.innerHTML += `<li>₹${expense}</li>`;
    });

    document.getElementById("totalExpense").innerText =
        "Total Amount: ₹" + total;
}

displayExpenses();

function calculateHealth() {
    let water = Number(document.getElementById("waterInput").value);
    let sleep = Number(document.getElementById("sleepInput").value);
    let steps = Number(document.getElementById("stepsInput").value);

    if (!water || !sleep || !steps) {
        alert("Please fill all fields");
        return;
    }

    let score = 0;
    let suggestions = [];

    // Water Check
    if (water >= 3) {
        score += 35;
    } else if (water >= 2) {
        score += 25;
        suggestions.push("Increase water intake to 3L daily.");
    } else {
        score += 10;
        suggestions.push("Drink more water. Minimum 2-3L required.");
    }

    // Sleep Check
    if (sleep >= 7 && sleep <= 9) {
        score += 35;
    } else if (sleep >= 5) {
        score += 20;
        suggestions.push("Try to sleep at least 7 hours.");
    } else {
        score += 10;
        suggestions.push("Very low sleep. Improve rest immediately.");
    }

    // Steps Check
    if (steps >= 10000) {
        score += 30;
    } else if (steps >= 5000) {
        score += 20;
        suggestions.push("Walk more to reach 10,000 steps.");
    } else {
        score += 10;
        suggestions.push("Low activity. Increase daily walking.");
    }

    let healthStatus = "";

    if (score >= 85) {
        healthStatus = "Excellent";
    } else if (score >= 65) {
        healthStatus = "Good";
    } else if (score >= 40) {
        healthStatus = "Average";
    } else {
        healthStatus = "Poor";
    }

    document.getElementById("healthOutput").innerHTML = `
        <h4>Health Report</h4>

        <p><b>Health Score:</b> ${score}/100</p>
        <p><b>Status:</b> ${healthStatus}</p>

        <h4>Suggestions:</h4>
        <ul>
            ${suggestions.map(s => `<li>${s}</li>`).join("")}
        </ul>
    `;
}

/* =========================
   DAILY MOTIVATION
========================= */

const quotes = [
    "Believe in yourself.",
    "Stay focused.",
    "Work hard daily.",
    "Success needs patience.",
    "Discipline wins.",
    "Small progress matters.",
    "Keep going.",
    "Dream big.",
    "Never quit.",
    "Be consistent.",
    "Push your limits.",
    "Stay positive.",
    "Learn every day.",
    "You are strong.",
    "Take action now.",
    "Keep moving.",
    "Stay hungry.",
    "Focus on growth.",
    "Hard work pays.",
    "Trust yourself.",
    "Start today.",
    "Success takes time.",
    "Rise again.",
    "Stay motivated.",
    "Progress is power.",
    "Consistency builds success.",
    "Do your best.",
    "Think bigger.",
    "Keep improving.",
    "Be fearless."
];

function getMotivation() {
    let random = Math.floor(Math.random() * quotes.length);

    document.getElementById("motivationOutput").innerText =
        quotes[random];
}


function sendMessage() {
    let input = document.getElementById("chatInput").value.toLowerCase();
    let chatBox = document.getElementById("chatBox");

    if (input === "") return;

    chatBox.innerHTML += `<p><b>You:</b> ${input}</p>`;

    let reply = "";

    // Health
    if (input.includes("health")) {
        reply = "Stay hydrated, sleep 7-8 hours, eat balanced food, and walk daily.";
    }

    // Diet
    else if (input.includes("diet")) {
        reply = "For better health: protein, fruits, vegetables, and less sugar.";
    }

    // Workout
    else if (input.includes("workout")) {
        reply = "Train at least 4-5 days weekly. Focus on strength + cardio.";
    }

    // Stress
    else if (input.includes("stress")) {
        reply = "Take breaks, breathe deeply, meditate, and reduce overthinking.";
    }

    // Study
    else if (input.includes("study")) {
        reply = "Study in 45-minute focused sessions and revise daily.";
    }

    // Motivation
    else if (input.includes("motivation")) {
        reply = "Success comes from consistency, not luck.";
    }

    // Sleep
    else if (input.includes("sleep")) {
        reply = "Avoid mobile before sleep and maintain a fixed sleeping time.";
    }

    // Money
    else if (input.includes("money")) {
        reply = "Save at least 20% of income and avoid unnecessary expenses.";
    }

    // Water
    else if (input.includes("water")) {
        reply = "Drink at least 2-3 liters of water every day.";
    }

    // Time
    else if (input.includes("time")) {
        reply = "Use time blocks, make priorities, and avoid distractions.";
    }

    // Weight loss
    else if (input.includes("weight loss")) {
        reply = "Eat fewer calories, avoid junk food, and walk 30 mins daily.";
    }

    // Weight gain
    else if (input.includes("weight gain")) {
        reply = "Increase protein, calories, and strength training.";
    }

    // Relationship
    else if (input.includes("relationship")) {
        reply = "Communication, trust, and respect are key in relationships.";
    }

    // Career
    else if (input.includes("career")) {
        reply = "Keep learning skills, stay disciplined, and build experience.";
    }

    // Productivity
    else if (input.includes("productive")) {
        reply = "Wake up early, plan your day, and avoid procrastination.";
    }

    // Mental health
    else if (input.includes("mental")) {
        reply = "Take rest, talk to trusted people, and practice mindfulness.";
    }

    // Routine
    else if (input.includes("routine")) {
        reply = "Wake early, exercise, work, study, eat healthy, and sleep on time.";
    }

    // Food
    else if (input.includes("food")) {
        reply = "Eat clean: fruits, vegetables, protein, and healthy carbs.";
    }

    // Habits
    else if (input.includes("habit")) {
        reply = "Start small, stay consistent, and track your progress daily.";
    }

    // Default
    else {
        reply = "I can help with health, diet, workout, stress, study, money, habits, career, and life advice.";
    }

    chatBox.innerHTML += `<p><b>AI:</b> ${reply}</p>`;

    chatBox.scrollTop = chatBox.scrollHeight;

    document.getElementById("chatInput").value = "";
}


/* =========================
   BMI CALCULATOR
========================= */

function calculateBMI() {
    let weight = Number(document.getElementById("weightInput").value);
    let height = Number(document.getElementById("heightInput").value) / 100;

    if (!weight || !height) {
        alert("Enter valid values");
        return;
    }

    let bmi = (weight / (height * height)).toFixed(1);

    let suggestion = "";

    if (bmi < 18.5) {
        suggestion = "Underweight. Increase protein and calories.";
    }
    else if (bmi < 25) {
        suggestion = "Normal. Maintain your health.";
    }
    else {
        suggestion = "Overweight. Reduce calories and exercise.";
    }

    document.getElementById("bmiOutput").innerHTML =
        `BMI: ${bmi}<br>${suggestion}`;
}


/* =========================
   AI DIET PLANNER
========================= */

let generatedDiet = "";

function generateDiet() {
    let weight = Number(document.getElementById("dietWeight").value);
    let height = Number(document.getElementById("dietHeight").value) / 100;
    let goal = document.getElementById("goalInput").value;
    let foodType = document.getElementById("foodType").value;

    if (!weight || !height) {
        alert("Please enter weight and height");
        return;
    }

    let bmi = (weight / (height * height)).toFixed(1);

    let suggestion = "";
    let morning = "";
    let breakfast = "";
    let midmeal = "";
    let lunch = "";
    let evening = "";
    let dinner = "";
    let sleep = "";

    // Weight Loss
    if (goal === "loss") {
        suggestion = "Reduce sugar, oily food, and increase walking.";

        if (foodType === "veg") {
            morning = "Warm lemon water";
            breakfast = "Oats + Apple";
            midmeal = "Green tea + Nuts";
            lunch = "2 Roti + Salad + Dal";
            evening = "Fruit bowl";
            dinner = "Soup + Vegetables";
            sleep = "1 Glass warm milk";
        } else {
            morning = "Black coffee";
            breakfast = "Boiled eggs + Brown bread";
            midmeal = "Nuts";
            lunch = "Chicken salad + Brown rice";
            evening = "Green tea";
            dinner = "Grilled fish + Vegetables";
            sleep = "Warm water";
        }
    }

    // Maintain Weight
    else if (goal === "maintain") {
        suggestion = "Maintain balanced meals and exercise.";

        if (foodType === "veg") {
            morning = "Warm water";
            breakfast = "Milk + Banana + Oats";
            midmeal = "Fruit";
            lunch = "Rice + Dal + Paneer";
            evening = "Tea + Biscuits";
            dinner = "Chapati + Vegetables";
            sleep = "Milk";
        } else {
            morning = "Warm water";
            breakfast = "Eggs + Toast";
            midmeal = "Fruit";
            lunch = "Rice + Chicken";
            evening = "Tea + Nuts";
            dinner = "Chapati + Fish";
            sleep = "Milk";
        }
    }

    // Weight Gain
    else {
        suggestion = "Increase calories and protein.";

        if (foodType === "veg") {
            morning = "Milk + Dry fruits";
            breakfast = "Paneer sandwich + Banana";
            midmeal = "Peanut butter toast";
            lunch = "Rice + Dal + Paneer + Curd";
            evening = "Protein shake";
            dinner = "Chapati + Paneer + Salad";
            sleep = "Milk + Banana";
        } else {
            morning = "Milk + Dry fruits";
            breakfast = "Eggs + Bread + Banana";
            midmeal = "Protein shake";
            lunch = "Rice + Chicken + Eggs";
            evening = "Peanut butter sandwich";
            dinner = "Chapati + Fish + Chicken";
            sleep = "Milk";
        }
    }

    generatedDiet = `
BMI: ${bmi}

Morning:
${morning}

Breakfast:
${breakfast}

Mid Meal:
${midmeal}

Lunch:
${lunch}

Evening Snack:
${evening}

Dinner:
${dinner}

Before Sleep:
${sleep}

Suggestion:
${suggestion}
`;

    document.getElementById("dietChart").innerHTML = `
        <h4>Your Personalized Diet Plan</h4>

        <p><b>BMI:</b> ${bmi}</p>

        <p><b>Morning:</b> ${morning}</p>
        <p><b>Breakfast:</b> ${breakfast}</p>
        <p><b>Mid Meal:</b> ${midmeal}</p>
        <p><b>Lunch:</b> ${lunch}</p>
        <p><b>Evening Snack:</b> ${evening}</p>
        <p><b>Dinner:</b> ${dinner}</p>
        <p><b>Before Sleep:</b> ${sleep}</p>

        <p><b>Health Suggestion:</b> ${suggestion}</p>
    `;
}

function downloadDietPDF() {
    if (!generatedDiet) {
        alert("Generate diet plan first");
        return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    let lines = doc.splitTextToSize(generatedDiet, 180);
    doc.text(lines, 10, 10);

    doc.save("DietPlan.pdf");
}


/* =========================
   WORKOUT SUGGESTION
========================= */
let workoutData = "";

function generateWorkout() {
    let type = document.getElementById("workoutType").value;

    let workout = "";
    let suggestion = "";

    if (type === "biceps") {
        workout = `
1. Dumbbell Curl - 3 sets × 15 reps
2. Hammer Curl - 3 sets × 12 reps
3. Barbell Curl - 4 sets × 10 reps
4. Concentration Curl - 3 sets × 12 reps
5. Cable Curl - 3 sets × 15 reps
`;
        suggestion = "Rest 45 sec between sets. Focus on slow movement.";
    }

    else if (type === "triceps") {
        workout = `
1. Tricep Pushdown - 3 sets × 15 reps
2. Skull Crusher - 3 sets × 12 reps
3. Bench Dip - 3 sets × 15 reps
4. Overhead Extension - 3 sets × 12 reps
5. Diamond Pushups - 3 sets × 10 reps
`;
        suggestion = "Keep elbows stable and controlled.";
    }

    else if (type === "chest") {
        workout = `
1. Pushups - 4 sets × 20 reps
2. Bench Press - 4 sets × 12 reps
3. Incline Press - 3 sets × 12 reps
4. Chest Fly - 3 sets × 15 reps
5. Decline Pushups - 3 sets × 15 reps
`;
        suggestion = "Stretch chest after workout.";
    }

    else if (type === "back") {
        workout = `
1. Pullups - 3 sets × 10 reps
2. Deadlift - 4 sets × 8 reps
3. Barbell Row - 3 sets × 12 reps
4. Lat Pulldown - 3 sets × 15 reps
5. Seated Row - 3 sets × 12 reps
`;
        suggestion = "Maintain straight back during lifts.";
    }

    else if (type === "legs") {
        workout = `
1. Squats - 4 sets × 20 reps
2. Lunges - 3 sets × 15 reps
3. Leg Press - 4 sets × 12 reps
4. Calf Raises - 3 sets × 25 reps
5. Leg Extension - 3 sets × 15 reps
`;
        suggestion = "Warm up before heavy leg workout.";
    }

    else if (type === "shoulder") {
        workout = `
1. Shoulder Press - 4 sets × 12 reps
2. Lateral Raise - 3 sets × 15 reps
3. Front Raise - 3 sets × 15 reps
4. Rear Delt Fly - 3 sets × 12 reps
5. Shrugs - 3 sets × 20 reps
`;
        suggestion = "Use moderate weight for proper form.";
    }

    else if (type === "abs") {
        workout = `
1. Crunches - 3 sets × 20 reps
2. Leg Raises - 3 sets × 15 reps
3. Plank - 3 sets × 60 sec
4. Russian Twist - 3 sets × 20 reps
5. Mountain Climbers - 3 sets × 30 reps
`;
        suggestion = "Control breathing during abs workout.";
    }

    else {
        workout = `
1. Pushups - 20 reps
2. Squats - 20 reps
3. Pullups - 10 reps
4. Plank - 60 sec
5. Running - 15 mins
`;
        suggestion = "Full body workout improves endurance.";
    }

    workoutData = `
Workout Type: ${type}

Warmup:
5-10 min light cardio

Exercises:
${workout}

Cooldown:
Stretch for 5 min

Suggestion:
${suggestion}
`;

    document.getElementById("workoutPlan").innerHTML = `
        <h4>${type.toUpperCase()} Workout Plan</h4>

        <p><b>Warmup:</b> 5-10 min light cardio</p>

        <pre>${workout}</pre>

        <p><b>Cooldown:</b> Stretch for 5 min</p>

        <p><b>Trainer Suggestion:</b> ${suggestion}</p>
    `;
}

function downloadWorkoutPDF() {
    if (!workoutData) {
        alert("Generate workout first");
        return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    let lines = doc.splitTextToSize(workoutData, 180);
    doc.text(lines, 10, 10);

    doc.save("WorkoutPlan.pdf");
}
window.onload = function () {
    const toggle = document.getElementById("themeToggle");
    const circle = document.getElementById("toggleCircle");

    toggle.addEventListener("click", function () {
        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {
            circle.innerHTML = "☀️";
        } else {
            circle.innerHTML = "🌙";
        }
    });
};
onclick="toggleTheme()"