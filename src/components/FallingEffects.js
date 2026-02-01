import { useEffect } from "react";

export default function FallingEffects() {
  useEffect(() => {
    const interval = setInterval(() => {
      const item = document.createElement("div");
      item.className = "falling-item";
      item.innerText = ["❤️", "🌹", "💋"][Math.floor(Math.random() * 3)];

      item.style.left = Math.random() * 100 + "vw";
      item.style.animationDuration = 3 + Math.random() * 3 + "s";
      item.style.fontSize = 20 + Math.random() * 25 + "px";

      document.body.appendChild(item);

      setTimeout(() => {
        item.remove();
      }, 6000);
    }, 300);

    return () => clearInterval(interval);
  }, []);

  return null;
}
