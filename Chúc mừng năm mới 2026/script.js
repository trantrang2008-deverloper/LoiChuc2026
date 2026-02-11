(function () {
        const c = document.getElementById("stars-canvas");
        const ctx = c.getContext("2d");
        let stars = [];
        function resize() {
          c.width = window.innerWidth;
          c.height = window.innerHeight;
          stars = Array.from({ length: 180 }, () => ({
            x: Math.random() * c.width,
            y: Math.random() * c.height,
            r: Math.random() * 1.4 + 0.2,
            a: Math.random(),
            da:
              (Math.random() * 0.008 + 0.002) * (Math.random() < 0.5 ? 1 : -1),
          }));
        }
        function draw() {
          ctx.clearRect(0, 0, c.width, c.height);
          stars.forEach((s) => {
            s.a += s.da;
            if (s.a > 1 || s.a < 0) s.da *= -1;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255,240,200,${s.a})`;
            ctx.fill();
          });
          requestAnimationFrame(draw);
        }
        window.addEventListener("resize", resize);
        resize();
        draw();
      })();

      (function () {
        const c = document.getElementById("fireworks-canvas");
        const ctx = c.getContext("2d");

        function resize() {
          c.width = window.innerWidth;
          c.height = window.innerHeight;
        }
        window.addEventListener("resize", resize);
        resize();

        const COLORS = [
          "#ff4444",
          "#ff8800",
          "#ffdd00",
          "#88ff44",
          "#44ddff",
          "#ff44cc",
          "#ffffff",
          "#ffbb00",
        ];

        class Particle {
          constructor(x, y, color) {
            this.x = x;
            this.y = y;
            this.color = color;
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 4 + 1.5;
            this.vx = Math.cos(angle) * speed;
            this.vy = Math.sin(angle) * speed;
            this.alpha = 1;
            this.r = Math.random() * 2.5 + 1;
            this.decay = Math.random() * 0.018 + 0.012;
            this.gravity = 0.06;
          }
          update() {
            this.vy += this.gravity;
            this.x += this.vx;
            this.y += this.vy;
            this.alpha -= this.decay;
          }
          draw(ctx) {
            ctx.save();
            ctx.globalAlpha = Math.max(0, this.alpha);
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.shadowColor = this.color;
            ctx.shadowBlur = 6;
            ctx.fill();
            ctx.restore();
          }
          isDead() {
            return this.alpha <= 0;
          }
        }

        class Rocket {
          constructor() {
            this.x = Math.random() * c.width * 0.7 + c.width * 0.15;
            this.y = c.height;
            this.ty = c.height * (0.15 + Math.random() * 0.45);
            this.vy = -(c.height - this.ty) / 44;
            this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
            this.done = false;
            this.trail = [];
          }
          update(particles) {
            this.trail.push({ x: this.x, y: this.y });
            if (this.trail.length > 10) this.trail.shift();
            this.y += this.vy;
            if (this.y <= this.ty) {
              this.done = true;
              const count = 80 + Math.floor(Math.random() * 60);
              for (let i = 0; i < count; i++) {
                particles.push(new Particle(this.x, this.y, this.color));
              }
            }
          }
          draw(ctx) {
            for (let i = 0; i < this.trail.length; i++) {
              const a = i / this.trail.length;
              ctx.beginPath();
              ctx.arc(this.trail[i].x, this.trail[i].y, 2 * a, 0, Math.PI * 2);
              ctx.fillStyle = this.color;
              ctx.globalAlpha = a * 0.7;
              ctx.fill();
            }
            ctx.globalAlpha = 1;
            ctx.beginPath();
            ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
            ctx.fillStyle = "#fff";
            ctx.shadowColor = this.color;
            ctx.shadowBlur = 10;
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }

        let particles = [];
        let rockets = [];
        let lastLaunch = 0;

        function loop(ts) {
          ctx.fillStyle = "rgba(0,0,0,.18)";
          ctx.fillRect(0, 0, c.width, c.height);

          // Launch rockets
          const interval = 900 + Math.random() * 600;
          if (ts - lastLaunch > interval) {
            rockets.push(new Rocket());
            if (Math.random() < 0.35) rockets.push(new Rocket());
            lastLaunch = ts;
          }

          // Rockets
          rockets = rockets.filter((r) => !r.done);
          rockets.forEach((r) => {
            r.update(particles);
            r.draw(ctx);
          });

          // Particles
          particles = particles.filter((p) => !p.isDead());
          particles.forEach((p) => {
            p.update();
            p.draw(ctx);
          });

          requestAnimationFrame(loop);
        }
        requestAnimationFrame(loop);
      })();

      (function () {
        const chars = [
          "福",
          "禄",
          "寿",
          "喜",
          "春",
          "财",
          "吉",
          "祥",
          "如",
          "意",
        ];
        const wrap = document.getElementById("lanterns");
        const count = Math.max(5, Math.floor(window.innerWidth / 160));
        for (let i = 0; i < count; i++) {
          const lw = document.createElement("div");
          lw.className = "lantern-wrap";
          lw.innerHTML = `
      <div class="lantern-string"></div>
      <div class="lantern-body"><div class="lantern-char">${chars[i % chars.length]}</div></div>
      <div class="lantern-tassel"></div>`;
          wrap.appendChild(lw);
        }
      })();

const audio = document.getElementById('bg-music');
      const btn   = document.getElementById('music-btn');
      let playing = false;

      // Tự động phát khi người dùng tương tác lần đầu
      function startMusic() {
        if (!playing) {
          audio.volume = 0.5;
          audio.play().then(() => {
            playing = true;
            btn.textContent = '🔊';
          }).catch(() => {});
        }
        document.removeEventListener('click', startMusicOnce);
        document.removeEventListener('touchstart', startMusicOnce);
      }

      function startMusicOnce(e) {
        if (e.target !== btn) startMusic();
      }

      document.addEventListener('click', startMusicOnce);
      document.addEventListener('touchstart', startMusicOnce);

      function toggleMusic() {
        if (playing) {
          audio.pause();
          playing = false;
          btn.textContent = '🔇';
        } else {
          audio.volume = 0.5;
          audio.play();
          playing = true;
          btn.textContent = '🔊';
        }
      }