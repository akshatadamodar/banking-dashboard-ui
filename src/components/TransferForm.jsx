import { useState } from "react";

function TransferForm() {
  const [receiver, setReceiver] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      `₹${amount} transferred successfully to ${receiver}`
    );

    setReceiver("");
    setAmount("");
  };

  return (
    <div className="form-container">
      <h2>Fund Transfer</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Receiver Name</label>

          <input
            type="text"
            placeholder="Enter receiver name"
            value={receiver}
            onChange={(e) => setReceiver(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Amount</label>

          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>

        <button type="submit">
          Transfer Money
        </button>
      </form>
    </div>
  );
}

export default TransferForm;