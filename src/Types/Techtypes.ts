import type { IconType } from "react-icons";

export type TechType = {
  id: number;
  name: string;
  description: string;
  category: "Frontend" | "Backend" | "Database" | "Tooling" | "Language";
  level: string;
  rating: number;
  icon: IconType;
  popular?: boolean;
};