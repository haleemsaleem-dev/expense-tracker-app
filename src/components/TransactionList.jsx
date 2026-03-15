import React, { useContext } from "react";
import { TransactionContext } from "./ContextAPI";

const TransactionList = () => {
  const { transactions, deleteTransaction } = useContext(TransactionContext);

  return (
    <div className="mt-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Transactions</h2>

      {transactions.length === 0 ? (
        <p className="text-gray-500">No transactions yet</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {transactions.map((item, index) => (
            <li
              key={index}
              className="p-4 bg-white shadow rounded-xl hover:bg-gray-50 transition"
            >
              <h3 className="font-semibold text-gray-800 mb-2">{item.title}</h3>

              <div className="flex justify-between items-center">
                <div className="flex gap-4 items-center">
                  <span
                    className={`font-medium capitalize ${
                      item.type === "income" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {item.type}
                  </span>
                  <span className="font-bold text-gray-700">
                    ₹{item.amount}
                  </span>
                </div>

                <button
                  onClick={() => deleteTransaction(index)}
                  className="bg-red-500 text-white px-3 py-1 rounded-xl hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TransactionList;
