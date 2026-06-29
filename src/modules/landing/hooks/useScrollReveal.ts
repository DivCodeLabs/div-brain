import { useEffect } from "react";

export function useScrollReveal(rootMargin = "0px 0px -80px 0px") {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      document.querySelectorAll<HTMLElement>(".reveal").forEach((el) => {
        el.classList.add("is-in");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin, threshold: 0.1 }
    );

    const targets = document.querySelectorAll<HTMLElement>(".reveal");
    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [rootMargin]);
}
