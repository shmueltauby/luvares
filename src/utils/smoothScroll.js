// Luxury smooth scroll — balanced duration, ease-in-out, interrupts on user input.
const NAV_OFFSET = 80;

let currentAnimation = null;

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function smoothScrollToElement(el, offset = NAV_OFFSET) {
  if (!el) return;

  // Cancel any in-flight scroll
  if (currentAnimation) {
    currentAnimation.cancelled = true;
  }

  const targetY = el.getBoundingClientRect().top + window.scrollY - offset;
  const startY = window.scrollY;
  const distance = targetY - startY;

  if (distance === 0) return;

  // Balanced: ~700ms for typical distances, scales gently
  const duration = Math.min(Math.max(Math.abs(distance) * 0.5, 500), 800);
  const startTime = performance.now();

  const animation = { cancelled: false };
  currentAnimation = animation;

  const step = (now) => {
    if (animation.cancelled) return;

    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    window.scrollTo(0, startY + distance * easeInOutCubic(progress));

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      currentAnimation = null;
    }
  };

  // Interrupt if the user scrolls manually (wheel/touch/key)
  const cancel = () => {
    animation.cancelled = true;
    currentAnimation = null;
    window.removeEventListener("wheel", cancel, { passive: true });
    window.removeEventListener("touchmove", cancel, { passive: true });
    window.removeEventListener("keydown", cancel);
  };
  window.addEventListener("wheel", cancel, { passive: true });
  window.addEventListener("touchmove", cancel, { passive: true });
  window.addEventListener("keydown", cancel);

  requestAnimationFrame(step);
}