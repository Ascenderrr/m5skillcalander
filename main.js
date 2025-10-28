const days = document.querySelector(".days");
//We kijken naar het jaar 2025, en de 7e maand. Dus july 2025.
let currentDate = new Date(2025, 6);
const lastDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1 - 1);
const numberOfDays = lastDayOfMonth.getDate();
const prevButton = document.querySelector("#prev");
const nextButton = document.querySelector("#next");
const monthTitle = document.getElementById("date");


function updateMonthTitle() {
    if (monthTitle) {
        monthTitle.textContent = currentDate.toLocaleString("nl-NL", { month: 'long', year: 'numeric' });
    }
}

function renderMonth(){
    const lastDayOfMonth = new Date(currentDate.getFullYear(),currentDate.getMonth() + 1, 1-1);
    const numberOfDays = lastDayOfMonth.getDate();

    const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
    if (firstDayOfMonth == 0) firstDayOfMonth = 7;
    for (let i = 0; i < firstDayOfMonth - 1; i++) {
        const emptyDay = document.createElement("li");
        emptyDay.classList.add("empty");
        days.appendChild(emptyDay);
    }

    for (let i = 1; i <= numberOfDays; i++) {
        const day = document.createElement("li");
        day.classList.add("day");
        day.textContent = i;
        days.appendChild(day);
    }
}

// Voeg deze regel toe aan het einde van renderMonth:
renderMonth = (function(orig) {
    return function() {
        orig.apply(this, arguments);
        updateMonthTitle();
    }
})(renderMonth);

function nextMonth() {
    days.innerHTML = "";
    currentDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1);
    renderMonth();
}

function prevMonth() {
    days.innerHTML = "";
    currentDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1);
    renderMonth();
}
nextButton.addEventListener("click", nextMonth);
prevButton.addEventListener("click", prevMonth);

const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
if (firstDayOfMonth == 0) firstDayOfMonth = 7;
for (let i = 0; i < firstDayOfMonth - 1; i++) {
    const emptyDay = document.createElement("li");
    emptyDay.classList.add("empty");
    days.appendChild(emptyDay);
}

for (let i = 1; i <= numberOfDays; i++) {
    const day = document.createElement("li");
    day.classList.add("day");
    day.textContent = i;
    days.appendChild(day);
}

updateMonthTitle();