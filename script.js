// Updates the dashboard clock.
function updateClock() {
    const clock = document.getElementById("clock");

    if (clock) {
        clock.textContent = new Date().toLocaleTimeString();
    }
}

updateClock();
setInterval(updateClock, 1000);

// Rover information and sensor readings.
const rovers = [
    { id: "R-01", zone: "Library", status: "online", battery: 92, temperature: 32, sonar: 120, speed: 1.2, distance: 2.4 },
    { id: "R-02", zone: "admin-block", status: "online", battery: 78, temperature: 35, sonar: 95, speed: 1.5, distance: 1.8 },
    { id: "R-03", zone: "f block", status: "online", battery: 54, temperature: 32, sonar: 140, speed: 1.7, distance: 1.4 },
    { id: "R-04", zone: "f block", status: "online", battery: 54, temperature: 32, sonar: 140, speed: 1.7, distance: 1.4 },
    { id: "R-05", zone: "f block", status: "online", battery: 54, temperature: 32, sonar: 140, speed: 1.7, distance: 1.4 }
];

let selectedRover = rovers[0];

// Displays rover information in the fleet table.
function renderFleet() {
    const body = document.getElementById("fleet-body");
    const searchInput = document.getElementById("rover-search");

    if (!body || !searchInput) {
        return;
    }

    const search = searchInput.value.toLowerCase();
    body.innerHTML = "";

    rovers
        .filter((rover) =>
            rover.id.toLowerCase().includes(search) ||
            rover.zone.toLowerCase().includes(search)
        )
        .forEach((rover) => {
            const row = document.createElement("tr");

            if (rover.id === selectedRover.id) {
                row.classList.add("selected-row");
            }

            row.innerHTML = `
                <td>${rover.id}</td>
                <td>${rover.zone}</td>
                <td>${rover.status}</td>
                <td>${rover.battery.toFixed(0)}%</td>
                <td>${rover.temperature.toFixed(1)}°C</td>
                <td>${rover.sonar.toFixed(0)} cm</td>
                <td>${rover.speed.toFixed(1)} m/s</td>
            `;

            row.addEventListener("click", () => {
                selectedRover = rover;
                renderFleet();
            });

            body.appendChild(row);
        });
}

// Calculates and displays the dashboard statistics.
function updateDashboard() {
    const online = rovers.filter((rover) => rover.status === "online").length;
    const averageBattery =
        rovers.reduce((sum, rover) => sum + rover.battery, 0) / rovers.length;
    const distance = rovers.reduce((sum, rover) => sum + rover.distance, 0);

    document.getElementById("online-count").textContent =
        `${online}/${rovers.length}`;
    document.getElementById("average-battery").textContent =
        `${averageBattery.toFixed(0)}%`;
    document.getElementById("distance").textContent =
        `${distance.toFixed(1)} km`;

    renderFleet();
}

document.getElementById("rover-search").addEventListener("input", renderFleet);
window.addEventListener("load", updateDashboard);