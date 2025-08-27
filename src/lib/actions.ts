"use server";


export async function getCategorySuggestion(expenseTitle: string) {
  try {
    if (!expenseTitle.trim()) {
      return { suggestion: null, error: null };
    }
  } catch (error) {
    console.error("Error getting category suggestion:", error);
    return {
      suggestion: null,
      error: "Failed to get category suggestion. Please try again.",
    };
  }
}
