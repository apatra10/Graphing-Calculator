const canvas = document.getElementById("plane");
const coco = canvas.getContext("2d");

const width = canvas.width;
const height = canvas.height;
const centerX = width / 2;
const centerY = height / 2;
const num2 = (width/25) + 1;
const num1 = num2.toString();
const num3 = -1 * (Math.floor(num1/2));
let num = num3.toString();
let poop = num;

coco.strokeStyle = "black";
coco.lineWidth = 2;
coco.beginPath();
coco.moveTo(0, centerY);
coco.lineTo(width, centerY);
coco.moveTo(centerX, 0);
coco.lineTo(centerX, height);
coco.stroke();

coco.lineWidth = 0.5;
coco.strokeStyle = '#ccc';

for (let x = 0; x < width; x += 25) {
    coco.beginPath();
    coco.moveTo(x, 0);
    coco.lineTo(x, height);
    coco.stroke();
}

for (let y = 0; y < height; y += 25) {
    coco.beginPath();
    coco.moveTo(0, y);
    coco.lineTo(width, y);
    coco.stroke();
}

coco.lineWidth = 1;
coco.strokeStyle = "black";

for (let x = 0; x <= width; x += 25) {
    coco.beginPath();
    coco.moveTo(width - x, centerY - 5);
    coco.lineTo(width - x, centerY + 5);
    coco.fillText(poop, width - x + 2, centerY - 8.5);
    poop++;
    coco.stroke();
}

poop = num;

for (let y = 0; y <= height; y += 25) {
    coco.beginPath();
    coco.moveTo(centerX + 5, height - y);
    coco.lineTo(centerX - 5, height - y);
    if(poop < 0 || poop > 0) {
        coco.fillText(poop, centerX - 15, height - y + 2)
        poop++;
    }
    else{
        poop++
    }
    coco.stroke();
}

poop = num;

document.getElementById("apply").onclick = function(){
    const equation = document.getElementById("equations").value
    let match = equation.match(/y\s*=\s*([-\d.]+)\s*x\s*([+-]\s*[\d.]+)?/i);
    if (!match) {
        console.error("Invalid equation format. Use y = mx + b");
        return;
    }
    let m = parseFloat(match[1]);
    let b;

    if (match[2]) {
        b = parseFloat(match[2].replace(/\s+/g, ''));
    }
    else {
        b = 0;
    }

    coco.beginPath();
    for (let xPixel = 0; xPixel <= width; xPixel++) {
        let x = (xPixel - centerX) / 25;
        let y = m * x + b;
        let yPixel = centerY - y * 25;

        if (xPixel === 0) {
            coco.moveTo(xPixel, yPixel);
        } else {
            coco.lineTo(xPixel, yPixel);
        }
    }

    coco.strokeStyle = "red";
    coco.lineWidth = 2;
    coco.stroke();
}

document.getElementById("clear").onclick = function() {
    coco.clearRect(0, 0, canvas.width, canvas.height);
    coco.strokeStyle = "black";
    coco.lineWidth = 2;
    coco.beginPath();
    coco.moveTo(0, centerY);
    coco.lineTo(width, centerY);
    coco.moveTo(centerX, 0);
    coco.lineTo(centerX, height);
    coco.stroke();

    coco.lineWidth = 0.5;
    coco.strokeStyle = '#ccc';

    for (let x = 0; x < width; x += 25) {
        coco.beginPath();
        coco.moveTo(x, 0);
        coco.lineTo(x, height);
        coco.stroke();
    }

    for (let y = 0; y < height; y += 25) {
        coco.beginPath();
        coco.moveTo(0, y);
        coco.lineTo(width, y);
        coco.stroke();
    }

    coco.lineWidth = 1;
    coco.strokeStyle = "black";

    for (let x = 0; x <= width; x += 25) {
        coco.beginPath();
        coco.moveTo(width - x, centerY - 5);
        coco.lineTo(width - x, centerY + 5);
        coco.fillText(poop, width - x + 2, centerY - 8.5);
        poop++;
        coco.stroke();
    }

    poop = num;

    for (let y = 0; y <= height; y += 25) {
        coco.beginPath();
        coco.moveTo(centerX + 5, height - y);
        coco.lineTo(centerX - 5, height - y);
        if(poop < 0 || poop > 0) {
            coco.fillText(poop, centerX - 15, height - y + 2)
            poop++;
        }
        else{
            poop++
        }
        coco.stroke();
    }

    poop = num;
}