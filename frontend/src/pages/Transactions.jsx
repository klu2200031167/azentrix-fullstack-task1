import { useState, useEffect } from 'react'
import axios from 'axios'

import Navbar from '../components/Navbar'
import TransactionList from '../components/TransactionList'

function Transactions() {

  const userId = localStorage.getItem('userId')

  const [transactions, setTransactions] = useState([])

  // ✅ GET ALL TRANSACTIONS FROM BACKEND
  const fetchTransactions = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/transactions/${userId}`
      )
      setTransactions(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  // load data when page opens
  useEffect(() => {
    fetchTransactions()
  }, [])

  // ✅ DELETE TRANSACTION FROM BACKEND
  const deleteTransaction = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/transactions/${id}`
      )

      // refresh after delete
      fetchTransactions()

    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div>
      <Navbar />

      <div className="container">

        <h1>Transactions</h1>

        <TransactionList
          transactions={transactions}
          deleteTransaction={deleteTransaction}
        />

      </div>
    </div>
  )
}

export default Transactions