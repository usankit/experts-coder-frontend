import { useEffect } from "react";

export default function Effects() {
  useEffect(() => {
    const move = (event) => {
      const card = event.target.closest?.(".work-grid > *, .member, .card");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--x", `${event.clientX - box.left}px`);
      card.style.setProperty("--y", `${event.clientY - box.top}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div className="floaters" aria-hidden="true">
      {["react/react", "python/python", "angular/angular", "java/java", "typescript/typescript"].map((p) => (
        <img key={p} src={`https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/${p}-original.svg`} alt="" />
      ))}
    </div>
  );
}
