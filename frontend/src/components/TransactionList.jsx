function TransactionList({
  transactions,
  deleteTransaction
}) {

  return (

    <div>

      {
        transactions.map((item, index) => (

          <div
            className="transaction"
            key={index}
          >

            <div>

              <h3>{item.title}</h3>

              <p>{item.category}</p>

              <small>{item.date}</small>

            </div>

            <div>

              <h3>₹ {item.amount}</h3>

              <button
                onClick={() =>
                  deleteTransaction(index)
                }
              >
                Delete
              </button>

            </div>

          </div>

        ))
      }

    </div>

  )
}

export default TransactionList