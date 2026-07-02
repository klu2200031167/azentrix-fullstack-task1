import { Link } from "react-router-dom";
import "../styles/AboutUs.css";

function AboutUs() {
  return (
    <div className="about-container">

      <h1>About Budget Tracker</h1>

      <p>
        Budget Tracker is a web application designed to help
        users manage their income and expenses efficiently.
      </p>

      <p>
        Users can add, edit, and delete transactions,
        categorize expenses, and monitor spending patterns
        through charts and summaries.
      </p>

      <p>
        The application helps users maintain financial
        records and make better budgeting decisions.
      </p>

      <h2>Features</h2>

      <ul>
        <li>Add Income and Expense Transactions</li>
        <li>Edit Existing Transactions</li>
        <li>Delete Transactions</li>
        <li>Monthly Financial Summary</li>
        <li>Interactive Pie Chart</li>
        <li>Responsive Design</li>
        <li>Secure User Login and Registration</li>
      </ul>

      <Link to="/dashboard">
        <button
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            backgroundColor: "#4facfe",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Back to Dashboard
        </button>
      </Link>

    </div>
  );
}

export default AboutUs;