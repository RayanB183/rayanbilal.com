// Lightweight animated starfield - a quiet nod to the astronomy channel.
// Vanilla canvas, no dependencies, respects reduced-motion.
(function () {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = document.getElementById("starfield");
    if (!canvas || reduce) return;

    const ctx = canvas.getContext("2d");
    let w, h, dpr, stars;

    function resize() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = canvas.width = Math.floor(window.innerWidth * dpr);
        h = canvas.height = Math.floor(window.innerHeight * dpr);
        canvas.style.width = window.innerWidth + "px";
        canvas.style.height = window.innerHeight + "px";

        const count = Math.round((window.innerWidth * window.innerHeight) / 7000);
        stars = Array.from({ length: count }, () => ({
            x: Math.random() * w,
            y: Math.random() * h,
            z: Math.random() * 0.8 + 0.2,
            tw: Math.random() * Math.PI * 2,
        }));
    }

    function frame(t) {
        ctx.clearRect(0, 0, w, h);
        for (const s of stars) {
            s.y += s.z * 0.12 * dpr;
            if (s.y > h) {
                s.y = 0;
                s.x = Math.random() * w;
            }
            const twinkle = 0.5 + 0.5 * Math.sin(s.tw + t * 0.0012);
            const r = s.z * 1.5 * dpr;
            ctx.globalAlpha = 0.25 + twinkle * 0.6 * s.z;
            ctx.fillStyle = "#cdd8ff";
            ctx.beginPath();
            ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
        requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });
    requestAnimationFrame(frame);
})();
