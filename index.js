

const hour = document.getElementById("hour");

const minute = document.getElementById("minute");

const ampm = document.getElementById("ampm");

const days = document.querySelectorAll(".day");

const saveBtn = document.getElementById("saveBtn");

const cancelBtn = document.getElementById("cancelBtn");

const result = document.getElementById("result");



for (let i = 1; i <= 12; i++) {

    let option = document.createElement("option");

    option.value = i;

    option.textContent = i;

    hour.appendChild(option);

}


for (let i = 0; i < 60; i++) {

    let option = document.createElement("option");

    option.value = i;

    option.textContent = String(i).padStart(2, "0");

    minute.appendChild(option);

}



hour.value = "12";

minute.value = "00";

ampm.value = "PM";




days.forEach(function(day) {

    day.addEventListener("click", function() {

        day.classList.toggle("active");

    });

});



saveBtn.addEventListener("click", function() {

    const selectedHour = hour.value;

    const selectedMinute = minute.value;

    const selectedAmPm = ampm.value;


    

    let selectedDays = [];

    days.forEach(function(day) {

        if (day.classList.contains("active")) {

            selectedDays.push(day.dataset.day);

        }

    });


    

    if (selectedDays.length === 0) {

        alert("Please select at least one day!");

        return;

    }


    

    const reminder = {

        time: selectedHour + ":" +
              selectedMinute + " " + selectedAmPm,

        days: selectedDays

    };


    

    localStorage.setItem(
        "meditationReminder",
        JSON.stringify(reminder)
    );


    
    result.style.display = "block";

    result.innerHTML =
        "<strong> Saved Successfully!</strong><br>" +
        "Time: " + reminder.time + "<br>" +
        "Days: " + reminder.days.join(", ");


    alert("Your meditation reminder Setup is saved!");

});




cancelBtn.addEventListener("click", function() {

    days.forEach(function(day) {

        day.classList.remove("active");

    });

    result.style.display = "none";

    localStorage.removeItem("meditationReminder");

});



