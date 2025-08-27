"use client";

import { useMemo } from "react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";
import type { Expense } from "@/lib/types";
import { CATEGORIES } from "@/lib/constants";

interface ExpenseChartProps {
  expenses: Expense[];
}

export function ExpenseChart({ expenses }: ExpenseChartProps) {
  const chartData = useMemo(() => {
    const dataByCat = CATEGORIES.map(category => ({
      name: category,
      total: 0,
      fill: "hsl(var(--primary))",
    }));

    expenses.forEach((expense) => {
      const categoryData = dataByCat.find(cat => cat.name === expense.category);
      if (categoryData) {
        categoryData.total += expense.amount;
      }
    });

    return dataByCat.filter(d => d.total > 0).sort((a,b) => b.total - a.total);
  }, [expenses]);
  
  const chartConfig = Object.fromEntries(
    CATEGORIES.map((category) => [
      category,
      {
        label: category,
        color: "hsl(var(--primary))",
      },
    ])
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Spending by Category</CardTitle>
      </CardHeader>
      <CardContent>
        {expenses.length > 0 ? (
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical" margin={{ left: 10 }}>
                  <XAxis type="number" hide />
                  <YAxis
                    dataKey="name"
                    type="category"
                    tickLine={false}
                    axisLine={false}
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    width={80}
                    tickFormatter={(value) => value.slice(0, 10)}
                  />
                  <Tooltip
                    cursor={{ fill: "hsl(var(--accent) / 0.2)" }}
                    content={<ChartTooltipContent
                        formatter={(value) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value as number)}
                        indicator="dot"
                    />}
                  />
                  <Bar dataKey="total" radius={[0, 4, 4, 0]} />
                </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        ) : (
          <div className="flex h-[300px] w-full items-center justify-center">
            <p className="text-sm text-muted-foreground">No data to display.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
