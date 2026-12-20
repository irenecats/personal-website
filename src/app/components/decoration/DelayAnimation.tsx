import { randomInteger } from "@/app/utils/MathUtils";
import { RefObject, useEffect } from "react";

export default function useRandomDelayAnimation(
  reference: RefObject<SVGElement | null>,
  minDelay: number,
  maxDelay: number,
  animationClass: string,
) {
  useEffect(() => {
    const svg = reference.current;
    if (!svg) return;

    for (const child of svg.children) {
      if (!(child instanceof SVGElement)) continue;
      // eslint-disable-next-line react-hooks/immutability -- DOM updates happen only inside this effect.
      child.style.animationDelay = `${randomInteger(minDelay, maxDelay)}ms`;
      child.classList.add(animationClass);
    }
  }, [animationClass, maxDelay, minDelay, reference]);
}
