import type { LucideIcon } from "lucide-react";
import type { CATEGORIES } from "./constants";

export type Category = (typeof CATEGORIES)[number];

export interface Expense {
  id: string;
  title: string;
  amount: number;
  date: Date;
  category: Category;
}

export type CategoryInfo = {
  label: string;
  value: Category;
  icon: LucideIcon;
};
