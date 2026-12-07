import { Braces } from "lucide-react";
import { technologies, type TechnologyId } from "@/data/skills";

const projectMarks = new Set(["nextdotjs", "react", "typescript", "tailwindcss", "nodedotjs", "express", "mongodb", "mongoose", "betterauth"]);

export default function TechnologyMark({ id, size = 24 }: { id: TechnologyId; size?: number }) {
  const { mark, color } = technologies[id];
  if (mark === "rest") return <Braces size={size} color={color} aria-hidden="true" focusable="false" />;

  const sprite = projectMarks.has(mark) ? "/images/projects/salonbook-stack.svg" : "/images/skills/brands.svg";

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={{ color }} aria-hidden="true" focusable="false">
      <use href={`${sprite}#${mark}`} />
    </svg>
  );
}
