const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let text = "I Love You Nuza";
let particles = [];
let time = 0;

// bentuk heart
for (let t = 0; t < Math.PI * 2; t += 0.06) {
  let x = 16 * Math.pow(Math.sin(t), 3);
  let y = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));

  particles.push({
    baseX: x,
    baseY: y,
    random: Math.random() * 100
  });
}

function draw() {
  ctx.fillStyle = "rgba(0,0,0,0.2)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  time += 0.04;

  particles.forEach(p => {
    // efek detak
    let scale = 15 + Math.sin(time) * 3;

    let x = canvas.width/2 + p.baseX * scale;
    let y = canvas.height/2 + p.baseY * scale;

    // efek flow gerak
    x += Math.sin(time + p.random) * 8;
    y += Math.cos(time + p.random) * 8;

    // 🔥 GLOW PINK NYALA
    ctx.shadowBlur = 25;
    ctx.shadowColor = "#ff4d9d";

    ctx.fillStyle = "#ff4d9d";
    ctx.font = "14px Arial";

    ctx.fillText(text, x, y);
  });

  requestAnimationFrame(draw);
}

draw();
