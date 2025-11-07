
const searchBar = document.getElementById("m1");
searchBar.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        const query = searchBar.value.trim();
        if (query) {
            alert(`You searched for: ${query}`);
            searchBar.value = "";
        } else {
            alert("Please type something to search.");
        }
    }
});

const maximiseBtn = document.querySelector(".maximise i");
const minimiseBtn = document.querySelector(".nav-minimise i");

maximiseBtn.addEventListener("click", () => {
    document.documentElement.requestFullscreen().catch(() => {
        alert("Fullscreen not supported in your browser.");
    });
});

minimiseBtn.addEventListener("click", () => {
    if (document.fullscreenElement) {
        document.exitFullscreen();
    } else {
        alert("You are not in fullscreen mode.");
    }
});

let darkMode = false;
const userIcon = document.querySelectorAll("#m2 i");

userIcon.forEach(icon => {
    icon.addEventListener("dblclick", () => {
        darkMode = !darkMode;
        if (darkMode) {
            document.body.style.backgroundColor = "#181818";
            document.body.style.color = "white";
            alert("Dark Mode Enabled 🌙");
        } else {
            document.body.style.backgroundColor = "#f0f2f5";
            document.body.style.color = "black";
            alert("Light Mode Enabled ☀️");
        }
    });
});


const addShortcutBtn = document.querySelector(".name #m2 i");
const nameDiv = document.querySelector(".name");

addShortcutBtn.addEventListener("click", () => {
    const shortcutName = prompt("Enter shortcut name:");
    if (shortcutName) {
        const newShortcut = document.createElement("div");
        newShortcut.style.marginTop = "10px";
        newShortcut.style.fontSize = "18px";
        newShortcut.textContent = `🔗 ${shortcutName}`;
        nameDiv.appendChild(newShortcut);
    }
});
