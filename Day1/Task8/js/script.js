const canvas = document.getElementById("salesChart");
const ctx = canvas.getContext("2d");
const tooltip = document.getElementById("tooltip");
const exportBtn = document.getElementById("exportBtn");

const salesData = [
    {month: "Jan", sales: 80000},
    {month: "Feb", sales: 52000},
    {month: "Mar", sales: 67000},
    {month: "Aor", sales: 93000},
    {month: "May", sales: 90000},
    {month: "Jun", sales: 50000},
    {month: "Jul", sales: 60000},
    {month: "Aug", sales: 80000},
    {month: "Sep", sales: 76000},
    {month: "Aug", sales: 85000},
    {month: "Oct", sales: 96000},
    {month: "Nov", sales: 45000},
    {month: "Dec", sales: 50000},
]

const chart = {
    left: 80,
    right: 30,
    top: 50,
    bottom: 70
}

const chartWidth = canvas.width - chart.left - chart.right;
const chartHeight = canvas.height - chart.top - chart.bottom;
const maxSales = Math.max(...salesData.map(item => item.sales));

let bars = [];
let animationProgress = 0;

function easeOut(t) {
    return 1 - Math.pow(1-t, 3);
}

function drawAxes() {
    ctx.strokeStyle = "#333";
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(chart.left, chart.top);
    ctx.lineTo(chart.left, canvas.height - chart.bottom);

    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(chart.left, canvas.height - chart.bottom);
    ctx.lineTo(canvas.width - chart.right, canvas.height - chart.bottom);
    ctx.stroke();
    ctx.save();

    ctx.translate(20, canvas.height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = "#333";
    ctx.font = "16px Arial";
    ctx.textAlign = "center";
    ctx.fillText("Monthly Sales (in INR)", 0, 0);
    ctx.restore();

    ctx.fillStyle = "#333";
    ctx.font = "16px Arial";
    ctx.textAlign = "center";
    ctx.fillText("Month", canvas.width/2, canvas.height-20);
}

function drawGridlines() {
    const n = 5;
    const baseY = canvas.height - chart.bottom;

    ctx.strokeStyle = "#ddd";
    ctx.lineWidth = 1;
    ctx.fillStyle = "#666";
    ctx.font = "12px Arial";
    ctx.textAlign = "right";

    for(let i=0; i<=n; i++) {
        const value = (maxSales / n) * i;
        const y = baseY - (value/maxSales) * chartHeight;
        ctx.beginPath();
        ctx.moveTo(chart.left, y);
        ctx.lineTo(canvas.width - chart.right, y);
        ctx.stroke();

        ctx.fillText(value, chart.left-10, y+4);
    }
}

function drawBars(progress) {
    bars = [];
    const baseY = canvas.height - chart.bottom;
    const gap = 15;
    const barWidth = (chartWidth - gap * (salesData.length -1))/salesData.length;

    salesData.forEach((item, index) => {
        const x = chart.left + index * (barWidth + gap);
        const fullHeight = (item.sales / maxSales) * chartHeight;
        const animatedHeight = fullHeight * progress;
        const y = baseY - animatedHeight;

        const gradient = ctx.createLinearGradient(0, y, 0, baseY);
        gradient.addColorStop(0, "#f6b26b");
        gradient.addColorStop(1, "#7b4b2a");
        ctx.fillStyle = gradient;

        ctx.fillRect(x, y, barWidth, animatedHeight);

        ctx.fillStyle = "#333";
        ctx.font = "13px Arial";
        ctx.textAlign = "center";
        ctx.fillText(item.month, x+barWidth/2, baseY + 25);

        bars.push({
            x: x,
            y: y,
            width: barWidth,
            height: animatedHeight,
            month: item.month,
            sales: item.sales
        });
    });
}

function drawChart() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawGridlines();
    drawAxes();
    drawBars(easeOut(animationProgress));
}

let animationStart = null;
const animationDuration = 1200;

function animate(timestamp) {
    if(!animationStart) {
        animationStart = timestamp;
    }

    const elapsed = timestamp - animationStart;
    animationProgress = Math.min(elapsed/animationDuration, 1);
    drawChart();

    if(animationProgress < 1) {
        requestAnimationFrame(animate);
    }
    else {
        animationProgress = 1;
        drawChart();
    }
}

requestAnimationFrame(animate);

canvas.addEventListener(
    "mousemove",
    function(event) {
        const rect = canvas.getBoundingClientRect();
        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;
        let hoveredBar = null;

        for(const bar of bars) {
            const insideX = mouseX >= bar.x && mouseX <= bar.x + bar.width;
            const insideY = mouseY >= bar.y && mouseY <= bar.y + bar.height;
            
            if(insideX && insideY) {
                hoveredBar = bar;
                break;
            }
        }

        if(hoveredBar) {
            tooltip.style.display = "block";
            tooltip.textContent = `${hoveredBar.month}: ${hoveredBar.sales}`;
            tooltip.style.left = `${hoveredBar.x + hoveredBar.width / 2}px`;
            tooltip.style.top = `${hoveredBar.y - 45}px`;
            canvas.style.cursor = "pointer";
        }
        else {
            tooltip.style.display = "none";
        }
    }
);

canvas.addEventListener("mouseleave", function() {
    tooltip.style.display = "none";
    canvas.style.cursor = "default";
});

exportBtn.addEventListener("click", function() {
    const image = canvas.toDataURL("image/jpeg");
    const link = document.createElement("a");
    link.download = "chayakada-sales.jpg";
    link.href = image;
    link.click();
})