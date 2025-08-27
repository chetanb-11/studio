"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { PlusCircle } from "lucide-react";
import type { Expense } from "@/lib/types";
import { ExpenseForm } from "./expense-form";
import { ExpenseList } from "./expense-list";
import { ExpenseChart } from "./expense-chart";

const initialExpenses: Expense[] = [
  { id: "1", title: "Monthly Rent", amount: 1200.0, date: new Date(2024, 6, 1), category: "Rent" },
  { id: "2", title: "Groceries from SuperMart", amount: 75.5, date: new Date(2024, 6, 5), category: "Groceries" },
  { id: "3", title: "Gasoline", amount: 45.0, date: new Date(2024, 6, 10), category: "Transportation" },
  { id: "4", title: "Dinner with friends", amount: 110.0, date: new Date(2024, 6, 12), category: "Food" },
  { id: "5", title: "Movie tickets", amount: 30.0, date: new Date(2024, 6, 15), category: "Entertainment" },
];

export default function Dashboard() {
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const sortedExpenses = useMemo(() => {
    return [...expenses].sort((a, b) => b.date.getTime() - a.date.getTime());
  }, [expenses]);

  const handleAdd = () => {
    setEditingExpense(null);
    setIsSheetOpen(true);
  };

  const handleEdit = (expense: Expense) => {
    setEditingExpense(expense);
    setIsSheetOpen(true);
  };

  const handleDelete = (id: string) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  const handleSave = (expenseData: Omit<Expense, "id">, id?: string) => {
    if (id) {
      setExpenses(
        expenses.map((exp) =>
          exp.id === id ? { ...expenseData, id } : exp
        )
      );
    } else {
      setExpenses([
        ...expenses,
        { ...expenseData, id: crypto.randomUUID() },
      ]);
    }
    setIsSheetOpen(false);
  };

  return (
    <div className="container mx-auto p-4 md:p-6 lg:p-8">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-1/3">
          <ExpenseChart expenses={expenses} />
        </div>
        <div className="w-full md:w-2/3">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold tracking-tight">Recent Expenses</h2>
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild>
                <Button onClick={handleAdd}>
                  <PlusCircle className="mr-2 h-4 w-4" /> Add Expense
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>{editingExpense ? "Edit Expense" : "Add New Expense"}</SheetTitle>
                </SheetHeader>
                <ExpenseForm
                  expense={editingExpense}
                  onSave={handleSave}
                  onCancel={() => setIsSheetOpen(false)}
                />
              </SheetContent>
            </Sheet>
          </div>
          <ExpenseList
            expenses={sortedExpenses}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </div>
    </div>
  );
}
