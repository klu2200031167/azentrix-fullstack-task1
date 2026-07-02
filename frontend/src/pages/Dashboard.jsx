import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/Dashboard.css";
import axios from "axios";

import {
  PieChart,
  Pie,
  Tooltip,
  Legend,
  Cell,
  ResponsiveContainer
} from "recharts";

function Dashboard() {

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const userId = user?.id;

  const [transactions, setTransactions] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    type: "Income",
    category: "",
    amount: "",
    date: ""
  });

  useEffect(() => {
    if (userId) {
      fetchTransactions();
    }
  }, [userId]);

  const fetchTransactions = async () => {
    try {

      const res = await axios.get(
        `http://localhost:5000/api/transactions/${userId}`
      );

      setTransactions(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const addTransaction = async () => {

    if (
      !formData.category ||
      !formData.amount ||
      !formData.date
    ) {
      alert("Please fill all fields");
      return;
    }

    try {

      if (editingId) {

        await axios.put(
          `http://localhost:5000/api/transactions/${editingId}`,
          {
            type: formData.type,
            category: formData.category,
            amount: formData.amount,
            transaction_date: formData.date
          }
        );

        setEditingId(null);

      } else {

        await axios.post(
          "http://localhost:5000/api/transactions/add",
          {
            user_id: userId,
            type: formData.type,
            category: formData.category,
            amount: formData.amount,
            transaction_date: formData.date
          }
        );
      }

      setFormData({
        type: "Income",
        category: "",
        amount: "",
        date: ""
      });

      fetchTransactions();

    } catch (error) {
      console.log(error);
    }
  };

  const deleteTransaction = async (id) => {

    try {

      await axios.delete(
        `http://localhost:5000/api/transactions/${id}`
      );

      fetchTransactions();

    } catch (error) {
      console.log(error);
    }
  };

  const editTransaction = (item) => {

    setEditingId(item.id);

    setFormData({
      type: item.type,
      category: item.category,
      amount: item.amount,
      date: item.transaction_date?.split("T")[0]
    });
  };

  const income = transactions
    .filter(item => item.type === "Income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const expense = transactions
    .filter(item => item.type === "Expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const balance = income - expense;

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyIncome = transactions
    .filter(item => {
      const d = new Date(item.transaction_date);
      return (
        item.type === "Income" &&
        d.getMonth() === currentMonth &&
        d.getFullYear() === currentYear
      );
    })
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const monthlyExpense = transactions
    .filter(item => {
      const d = new Date(item.transaction_date);
      return (
        item.type === "Expense" &&
        d.getMonth() === currentMonth &&
        d.getFullYear() === currentYear
      );
    })
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const monthlySavings =
    monthlyIncome - monthlyExpense;

  const yearlyIncome = transactions
    .filter(item => {
      const d = new Date(item.transaction_date);
      return (
        item.type === "Income" &&
        d.getFullYear() === currentYear
      );
    })
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const yearlyExpense = transactions
    .filter(item => {
      const d = new Date(item.transaction_date);
      return (
        item.type === "Expense" &&
        d.getFullYear() === currentYear
      );
    })
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const chartData = [
    { name: "Income", value: income },
    { name: "Expense", value: expense }
  ];

  const COLORS = [
    "#00C49F",
    "#FF4D4D"
  ];

  return (
    <div className="dashboard">

      <h1>Budget Tracker</h1>

      <h3>Welcome, {user?.name}</h3>

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px"
        }}
      >
        <Link to="/about">
          <button>About Us</button>
        </Link>

        <button
          onClick={() => {
            localStorage.removeItem("user");
            window.location.href = "/login";
          }}
        >
          Logout
        </button>
      </div>

      <div className="cards">

  <div className="card income">
    <h3>Total Income</h3>
    <h2>₹{income}</h2>
  </div>

  <div className="card expense">
    <h3>Total Expense</h3>
    <h2>₹{expense}</h2>
  </div>

  <div className="card balance">
    <h3>Balance</h3>
    <h2>₹{balance}</h2>
  </div>

  <div className="card savings">
    <h3>Monthly Savings</h3>
    <h2>₹{monthlySavings}</h2>
  </div>

  <div className="card income">
    <h3>Yearly Income</h3>
    <h2>₹{yearlyIncome}</h2>
  </div>

  <div className="card expense">
    <h3>Yearly Expense</h3>
    <h2>₹{yearlyExpense}</h2>
  </div>

</div>

      <div className="form-container">

        <select
          name="type"
          value={formData.type}
          onChange={handleChange}
        >
          <option value="Income">Income</option>
          <option value="Expense">Expense</option>
        </select>

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
        />

        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={formData.amount}
          onChange={handleChange}
        />

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
        />

        <button onClick={addTransaction}>
          {editingId
            ? "Update Transaction"
            : "Add Transaction"}
        </button>

      </div>

      <div className="chart-section">

        <ResponsiveContainer
          width="100%"
          height={300}
        >
          <PieChart>

            <Pie
              data={chartData}
              dataKey="value"
              outerRadius={100}
              label
            >
              {chartData.map(
                (entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index]}
                  />
                )
              )}
            </Pie>

            <Tooltip />
            <Legend />

          </PieChart>
        </ResponsiveContainer>

      </div>

      <h2>Transaction History</h2>

      <table>

        <thead>
          <tr>
            <th>Type</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {transactions.map((item) => (

            <tr key={item.id}>

              <td>{item.type}</td>

              <td>{item.category}</td>

              <td>₹{item.amount}</td>

              <td>
                {item.transaction_date?.split("T")[0]}
              </td>

              <td>

                <button
                  onClick={() =>
                    editTransaction(item)
                  }
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteTransaction(item.id)
                  }
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Dashboard;
