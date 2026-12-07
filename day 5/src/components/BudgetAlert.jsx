import { useExpenses } from "../context/ExpenseContext";

function BudgetAlert() {
  const { totalSpent, budget } = useExpenses();

  if (totalSpent <= budget * 0.8) return null;

  const isOver = totalSpent > budget;

  return (
    <div
      className={`p-3 rounded-lg text-sm font-medium border ${
        isOver
          ? "bg-red-50 text-red-700 border-red-200"
          : "bg-yellow-50 text-yellow-800 border-yellow-200"
      }`}
    >
      {isOver
        ? `You are over budget by ₹${totalSpent - budget}!`
        : "Warning: you have used more than 80% of your budget."}
    </div>
  );
}

export default BudgetAlert;