class ConfettiManager {
    constructor() {
        this.canvas = document.getElementById('confetti-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.animating = false;
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticle(x, y) {
        const colors = ['#7c3aed', '#ec4899', '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#a78bfa', '#f472b6'];
        return {
            x: x || Math.random() * this.canvas.width,
            y: y || -20,
            size: Math.random() * 8 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            speedX: (Math.random() - 0.5) * 8,
            speedY: Math.random() * 4 + 2,
            rotation: Math.random() * 360,
            rotationSpeed: (Math.random() - 0.5) * 10,
            opacity: 1,
            shape: Math.floor(Math.random() * 3)
        };
    }

    burst(x, y, count = 80) {
        for (let i = 0; i < count; i++) {
            const p = this.createParticle(x, y);
            p.speedX = (Math.random() - 0.5) * 16;
            p.speedY = (Math.random() - 0.5) * 16 - 4;
            this.particles.push(p);
        }
        if (!this.animating) this.animate();
    }

    rain(duration = 3000) {
        const interval = setInterval(() => {
            for (let i = 0; i < 5; i++) {
                this.particles.push(this.createParticle());
            }
        }, 50);
        setTimeout(() => clearInterval(interval), duration);
        if (!this.animating) this.animate();
    }

    bigCelebration() {
        this.rain(4000);
        setTimeout(() => this.burst(this.canvas.width * 0.3, this.canvas.height * 0.3, 60), 500);
        setTimeout(() => this.burst(this.canvas.width * 0.7, this.canvas.height * 0.3, 60), 1000);
        setTimeout(() => this.burst(this.canvas.width * 0.5, this.canvas.height * 0.2, 100), 1500);
    }

    animate() {
        this.animating = true;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.particles.forEach((p, i) => {
            p.x += p.speedX;
            p.y += p.speedY;
            p.speedY += 0.15;
            p.speedX *= 0.99;
            p.rotation += p.rotationSpeed;
            p.opacity -= 0.005;

            if (p.opacity <= 0 || p.y > this.canvas.height + 20) {
                this.particles.splice(i, 1);
                return;
            }

            this.ctx.save();
            this.ctx.translate(p.x, p.y);
            this.ctx.rotate((p.rotation * Math.PI) / 180);
            this.ctx.globalAlpha = p.opacity;
            this.ctx.fillStyle = p.color;

            if (p.shape === 0) {
                this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            } else if (p.shape === 1) {
                this.ctx.beginPath();
                this.ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
                this.ctx.fill();
            } else {
                this.ctx.beginPath();
                this.ctx.moveTo(0, -p.size / 2);
                this.ctx.lineTo(p.size / 2, p.size / 2);
                this.ctx.lineTo(-p.size / 2, p.size / 2);
                this.ctx.closePath();
                this.ctx.fill();
            }

            this.ctx.restore();
        });

        if (this.particles.length > 0) {
            requestAnimationFrame(() => this.animate());
        } else {
            this.animating = false;
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }
}
