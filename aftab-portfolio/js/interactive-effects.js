/* Subtle cursor-follow tilt for the hero profile card.
   Touch devices and reduced-motion users keep the static layout. */
(() => {
    const card = document.querySelector(".profile-card");
    const visual = document.querySelector(".hero-visual");
    const tags = document.querySelectorAll(".floating-tag");

    if (!card || !visual) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (reduceMotion || !finePointer) return;

    let frame = null;

    const reset = () => {
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
        card.style.setProperty("--lift-z", "0px");
        tags.forEach((tag) => {
            tag.style.transform = "";
        });
    };

    visual.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        const clampedX = Math.max(0, Math.min(1, x));
        const clampedY = Math.max(0, Math.min(1, y));

        if (frame) cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
            const rotateY = (clampedX - 0.5) * 11;
            const rotateX = (0.5 - clampedY) * 10;

            card.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
            card.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
            card.style.setProperty("--lift-z", "7px");

            tags.forEach((tag, index) => {
                const direction = index === 0 ? 1 : -1;
                const moveX = (clampedX - 0.5) * 13 * direction;
                const moveY = (clampedY - 0.5) * 11 * direction;
                tag.style.transform = `translate3d(${moveX.toFixed(1)}px, ${moveY.toFixed(1)}px, 0)`;
            });
        });
    });

    visual.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
})();
