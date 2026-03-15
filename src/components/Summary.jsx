import React, { useContext } from "react";
import { TransactionContext } from "./ContextAPI";

const Summary = () => {
  const { transactions } = useContext(TransactionContext);

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const balance = income - expense;

  return (
    <div className="flex justify-between gap-4">
      <div className="flex-1 bg-green-100 shadow-md rounded-xl p-4 text-center hover:scale-105 transform transition">
        <h3 className="font-semibold text-gray-700">Income</h3>
        <p className="text-2xl font-bold text-green-700 mt-2">₹{income}</p>
      </div>

      <div className="flex-1 bg-red-100 shadow-md rounded-xl p-4 text-center hover:scale-105 transform transition">
        <h3 className="font-semibold text-gray-700">Expense</h3>
        <p className="text-2xl font-bold text-red-600 mt-2">₹{expense}</p>
      </div>

      <div className="flex-1 bg-blue-100 shadow-md rounded-xl p-4 text-center hover:scale-105 transform transition">
        <h3 className="font-semibold text-gray-700">Balance</h3>
        <p className="text-2xl font-bold text-blue-600 mt-2">₹{balance}</p>
      </div>
    </div>
  );
};

export default Summary;