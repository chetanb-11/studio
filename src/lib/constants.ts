import type { CategoryInfo } from "./types";
import {
  Utensils,
  Car,
  Home,
  Zap,
  Film,
  ShoppingCart,
  Plane,
  ShoppingBasket,
  Receipt,
  HelpCircle,
} from "lucide-react";

export const CATEGORIES = [
  "Food",
  "Transportation",
  "Rent",
  "Utilities",
  "Entertainment",
  "Shopping",
  "Travel",
  "Groceries",
  "Bills",
  "Other",
] as const;

export const CATEGORY_INFO: CategoryInfo[] = [
  { label: "Food", value: "Food", icon: Utensils },
  {
    label: "Transportation",
    value: "Transportation",
    icon: Car,
  },
  { label: "Rent", value: "Rent", icon: Home },
  { label: "Utilities", value: "Utilities", icon: Zap },
  {
    label: "Entertainment",
    value: "Entertainment",
    icon: Film,
  },
  { label: "Shopping", value: "Shopping", icon: ShoppingCart },
  { label: "Travel", value: "Travel", icon: Plane },
  {
    label: "Groceries",
    value: "Groceries",
    icon: ShoppingBasket,
  },
  { label: "Bills", value: "Bills", icon: Receipt },
  { label: "Other", value: "Other", icon: HelpCircle },
];
