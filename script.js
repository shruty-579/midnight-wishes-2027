
        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 60,
            color: colors[Math.floor(Math.random() * colors.length)]
        });
    }
}

function animateFireworks() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.035;
        p.life--;

        ctx.globalAlpha = Math.max(0, p.life / 60);
        ctx.fillStyle = p.color;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fill();
    });

    particles = particles.filter(p => p.life > 0);

    ctx.globalAlpha = 1;
    requestAnimationFrame(animateFireworks);
}

animateFireworks();

/* FLOATING STARS */

const starContainer = document.getElementById("stars");

for (let i = 0; i < 25; i++) {
    const star = document.createElement("span");

    star.className = "star";
    star.textContent = "✦";

    star.style.left = Math.random() * 100 + "%";
    star.style.fontSize = (Math.random() * 12 + 8) + "px";
    star.style.animationDuration = (Math.random() * 8 + 6) + "s";
    star.style.animationDelay = (Math.random() * 10) + "s";

    starContainer.appendChild(star);
}

