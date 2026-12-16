// A local state layer expands from the contact point. Drag handles use
// their own press feedback so they never force a layout read during a drag.
document.addEventListener("pointerdown", (event) => {
  const button = event.target.closest("button:not(:disabled)");
  if (!button || event.button !== 0 ||
      button.matches(".endpoint-handle, .drag-grip, .rotate-handle") ||
      matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const box = button.getBoundingClientRect();
  const size = Math.hypot(box.width, box.height);
  const wave = document.createElement("span");
  wave.className = "ink-wave";
  wave.style.width = wave.style.height = `${size * 2}px`;
  wave.style.left = `${event.clientX - box.left - size}px`;
  wave.style.top = `${event.clientY - box.top - size}px`;
  wave.addEventListener("animationend", () => wave.remove(), { once: true });
  wave.addEventListener("animationcancel", () => wave.remove(), { once: true });
  button.append(wave);
});
