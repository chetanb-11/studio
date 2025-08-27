"use server";

import { suggestExpenseCategory } from "@/ai/flows/suggest-expense-category";

export async function getCategorySuggestion(expenseTitle: string) {
  try {
    if (!expenseTitle.trim()) {
      return { suggestion: null, error: null };
    }
    const { suggestedCategory } = await suggestExpenseCategory({ expenseTitle });
    return { suggestion: suggestedCategory, error: null };
  } catch (error) {
    console.error("Error getting category suggestion:", error);
    return {
      suggestion: null,
      error: "Failed to get category suggestion. Please try again.",
    };
  }
}
