import React, { useState, useContext } from "react";
import { useForm } from "react-hook-form";
import TransactionList from "../components/TransactionList";
import Summary from "../components/Summary";
import { TransactionContext } from "../components/ContextAPI";

const Form = () => {
  const { register, handleSubmit, reset } = useForm();
  const { transactions, addTransaction, deleteTransaction } =
    useContext(TransactionContext);

  const onSubmit = (data) => {
    addTransaction(data);
    reset();
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-gray-50 rounded-2xl shadow-xl">
      <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
        Expense Tracker
      </h1>

      <Summary />

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4 mt-6"
      >
        <input
          type="text"
          placeholder="Title"
          className="border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 placeholder-gray-500"
          {...register("title", { required: true })}
        />
        <input
          type="number"
          placeholder="Amount"
          className="border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 placeholder-gray-500"
          {...register("amount", { required: true })}
        />
        <select
          className="border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 text-gray-600"
          {...register("type")}
        >
          <option value="">Select Type</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select
          className="border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 text-gray-600"
          {...register("category")}
        >
          <option value="">Category</option>
          <option value="food">Food</option>
          <option value="shopping">Shopping</option>
          <option value="bills">Bills</option>
          <option value="transport">Transport</option>
        </select>
        <button
          type="submit"
          className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-3 rounded-xl font-semibold hover:from-purple-500 hover:to-indigo-500 transition"
        >
          Add
        </button>
      </form>

      <TransactionList />
    </div>
  );
};

export default Form;
