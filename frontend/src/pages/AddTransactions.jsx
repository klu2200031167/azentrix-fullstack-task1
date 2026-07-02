import { useState } from 'react'
import axios from 'axios'

import Navbar from '../components/Navbar'
import TransactionForm from '../components/TransactionForm'

function AddTransactions() {

  const userId = localStorage.getItem('userId')

  const [formData, setFormData] = useState({
    type: 'Income',
    category: '',
    amount: '',
    date: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // ✅ ADD TRANSACTION (BACKEND CALL)
  const addTransaction = async () => {
    try {
      await axios.post(
        'http://localhost:5000/api/transactions/add',
        {
          user_id: userId,
          type: formData.type,
          category: formData.category,
          amount: formData.amount,
          transaction_date: formData.date
        }
      )

      alert('Transaction Added')

      // reset form
      setFormData({
        type: 'Income',
        category: '',
        amount: '',
        date: ''
      })

    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div>
      <Navbar />

      <div className="container">

        <h1>Add Transaction</h1>

        <TransactionForm
          formData={formData}
          handleChange={handleChange}
          addTransaction={addTransaction}
        />

      </div>
    </div>
  )
}

export default AddTransactions