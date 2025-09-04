import React from "react";

function ExpenseList({ expenses }) {
  return (
    <div>
      <h2 className="font-semibold mb-2">Expenses</h2>
      <ul>
        {expenses.map((exp) => (
          <li key={exp._id}>
            {exp.title} - ₹{exp.amount}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ExpenseList;