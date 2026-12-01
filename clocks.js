const cities = [
    { id: "karachi", zone: "Asia/Karachi" },
    { id: "kolkata", zone: "Asia/Kolkata" },
    { id: "dubai", zone: "Asia/Dubai" },
    { id: "riyadh", zone: "Asia/Riyadh" },
    { id: "shanghai", zone: "Asia/Shanghai" },
    { id: "tokyo", zone: "Asia/Tokyo" },
    { id: "singapore", zone: "Asia/Singapore" },
    { id: "london", zone: "Europe/London" },
    { id: "berlin", zone: "Europe/Berlin" },
    { id: "newyork", zone: "America/New_York" },
    { id: "chicago", zone: "America/Chicago" },
    { id: "la", zone: "America/Los_Angeles" },
    { id: "sydney", zone: "Australia/Sydney" },
    { id: "auckland", zone: "Pacific/Auckland" }
];

function updateClocks() {
    const now = new Date();

    for (let i = 0; i < cities.length; i++) {
        const city = cities[i];
        const timeElement = document.getElementById("time-" + city.id);
        const dateElement = document.getElementById("date-" + city.id);

        const currentTime = now.toLocaleTimeString("en-US", { timeZone: city.zone });
        const currentDate = now.toLocaleDateString("en-US", {
            timeZone: city.zone,
            weekday: "short",
            year: "numeric",
            month: "short",
            day: "numeric"
        });

        timeElement.textContent = currentTime;
        dateElement.textContent = currentDate;
    }
}

updateClocks();
setInterval(updateClocks, 1000);