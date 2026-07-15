// Get the drop zone from the HTML
const zone = document.getElementById("zone");

// Starting mouse position
let from = {
    x: 0,
    y: 0
};

// Spring animation settings
const SPRING = {
    duration: 450,
    easing: "ease-out",
    fill: "both"
};

// Prevent the browser from opening the file
zone.addEventListener("dragover", (e) => {
    e.preventDefault();
});

// Handle dropped files
zone.addEventListener("drop", (e) => {
    e.preventDefault();

    from = {
        x: e.clientX,
        y: e.clientY
    };

    add(e.dataTransfer.files);
});

// Example add() function
function add(files) {
    for (const file of files) {

        const el = document.createElement("div");
        el.className = "file";
        el.textContent = file.name;

        zone.appendChild(el);

        const rect = el.getBoundingClientRect();

        const now = {
            cx: rect.left + rect.width / 2,
            cy: rect.top + rect.height / 2
        };

        el.animate(
            [
                {
                    transform: `translate(${from.x - now.cx}px, ${from.y - now.cy}px)`
                },
                {
                    transform: "translate(0, 0)"
                }
            ],
            SPRING
        );
    }
}