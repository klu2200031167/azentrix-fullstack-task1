import { Link } from 'react-router-dom'

function Navbar() {

  return (

    <nav className="navbar">

      <h2>Budget Tracker</h2>

      <div>

        <Link to="/dashboard">
          Dashboard
        </Link>

        <Link to="/transactions">
          Transactions
        </Link>

        <Link to="/add">
          Add
        </Link>

      </div>

    </nav>

  )
}

export default Navbar