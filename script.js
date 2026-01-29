const prizes = [
    { label: "R500 CASH", weight: 5, color: "#e84393" },   // 💎 rare
    { label: "FREE ITEM", weight: 15, color: "#6c5ce7" },
    { label: "R50 VOUCHER", weight: 20, color: "#00b894" },
    { label: "10% OFF", weight: 30, color: "#0984e3" },
    { label: "FREE DELIVERY", weight: 20, color: "#fdcb6e" },
    { label: "TRY AGAIN", weight: 10, color: "#d63031" }
];

const svg = document.getElementById("wheel");
const center = 160;
const radius = 150;

let totalWeight = prizes.reduce((sum, p) => sum + p.weight, 0);
let currentRotation = 0;
let spinning = false;

// 🔹 Draw wheel
let startAngle = 0;

prizes.forEach(prize => {
    const sliceAngle = (prize.weight / totalWeight) * 360;
    const endAngle = startAngle + sliceAngle;

    drawSlice(startAngle, endAngle, prize.color, prize.label);
    startAngle = endAngle;
});

function polar(cx, cy, r, angle) {
    const rad = (angle - 90) * Math.PI / 180;
    return {
        x: cx + r * Math.cos(rad),
        y: cy + r * Math.sin(rad)
    };
}

function drawSlice(start, end, color, text) {
    const p1 = polar(center, center, radius, start);
    const p2 = polar(center, center, radius, end);
    const largeArc = end - start > 180 ? 1 : 0;

    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", `
        M ${center} ${center}
        L ${p1.x} ${p1.y}
        A ${radius} ${radius} 0 ${largeArc} 1 ${p2.x} ${p2.y}
        Z
    `);
    path.setAttribute("fill", color);
    svg.appendChild(path);

    // Text
    const mid = (start + end) / 2;
    const textPos = polar(center, center, radius * 0.65, mid);

    const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
    label.setAttribute("x", textPos.x);
    label.setAttribute("y", textPos.y);
    label.setAttribute("text-anchor", "middle");
    label.setAttribute("transform", `rotate(${mid}, ${textPos.x}, ${textPos.y})`);
    label.textContent = text;

    svg.appendChild(label);
}

// 🔹 Spin logic
function spin() {
    if (spinning) return;
    spinning = true;

    const spinDegrees = Math.floor(Math.random() * 360) + 1080;
    currentRotation += spinDegrees;

    svg.style.transform = `rotate(${currentRotation}deg)`;

    setTimeout(() => {
        const normalized = (360 - (currentRotation % 360)) % 360;
        let acc = 0;

        for (let prize of prizes) {
            const angle = (prize.weight / totalWeight) * 360;
            if (normalized >= acc && normalized < acc + angle) {
                document.getElementById("result").innerHTML =
                    `🎉 You won: <strong>${prize.label}</strong>`;
                break;
            }
            acc += angle;
        }

        spinning = false;
    }, 4000);
}
