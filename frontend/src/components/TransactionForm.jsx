import { useState } from 'react'

function TransactionForm({ addTransaction }) {

  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    type: 'expense',
    category: '',
    date: ''
  })

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {

    e.preventDefault()

    addTransaction({
      ...formData,
      amount: Number(formData.amount)
    })

    setFormData({
      title: '',
      amount: '',
      type: 'expense',
      category: '',
      date: ''
    })
  }

  return (

    <form
      className="form"
      onSubmit={handleSubmit}
    >

      <input
        type="text"
        name="title"
        placeholder="Title"
        value={formData.title}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="amount"
        placeholder="Amount"
        value={formData.amount}
        onChange={handleChange}
        required
      />

      <select
        name="type"
        value={formData.type}
        onChange={handleChange}
      >

        <option value="income">
          Income
        </option>

        <option value="expense">
          Expense
        </option>

      </select>

      <input
        type="text"
        name="category"
        placeholder="Category"
        value={formData.category}
        onChange={handleChange}
        required
      />

      <input
        type="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
        required
      />

      <button type="submit">
        Add Transaction
      </button>

    </form>

  )
}

export default TransactionForm