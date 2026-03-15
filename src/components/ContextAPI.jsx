import React, { createContext, useState } from "react";

export const TransactionContext = createContext();

const ContextAPI = ({ children }) => {
  const [transactions, setTransactions] = useState([]);

  const addTransaction = (data) => {
    setTransactions([...transactions, data]);
  };

  const deleteTransaction = (index) => {
    const newTransactions = transactions.filter((_, i) => i !== index);
    setTransactions(newTransactions);
  };

  return (
    <TransactionContext.Provider
      value={{ transactions, addTransaction, deleteTransaction }}
    >
      {children}
    </TransactionContext.Provider>
  );
};

export default ContextAPI;
