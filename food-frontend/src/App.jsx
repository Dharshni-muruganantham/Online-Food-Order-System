import { useState, useEffect } from "react";
import API from "./services/api";
import "./App.css";

function App() {

  const [order, setOrder] = useState({
    customerName: "",
    item: "",
    amount: ""
  });

  const [success, setSuccess] = useState(false);
  const [orders, setOrders] = useState([]);
  const [currentStatus, setCurrentStatus] = useState("PLACED");

  // Load Orders
  const loadOrders = async () => {
    try {
      const response = await API.get("");
      console.log("Orders:", response.data);
      setOrders(response.data);
    } catch (error) {
      console.error("Load Orders Error:", error);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  // Handle Input
  const handleChange = (e) => {
    setOrder({
      ...order,
      [e.target.name]: e.target.value
    });
  };

  // Place Order
  const placeOrder = async () => {

    // Validation
    if (
      order.customerName.trim() === "" ||
      order.item.trim() === "" ||
      order.amount === ""
    ) {
      alert("⚠ Please fill all fields");
      return;
    }

    try {

      const newOrder = {
        customerName: order.customerName.trim(),
        item: order.item.trim(),
        amount: parseFloat(order.amount),
        status: "PLACED"
      };

      console.log("Sending:", newOrder);

      const response = await API.post("", newOrder);

      console.log("Saved:", response.data);

      setSuccess(true);

      await loadOrders();

      // Tracking Animation
      setCurrentStatus("PLACED");

      setTimeout(() => setCurrentStatus("PREPARING"), 3000);
      setTimeout(() => setCurrentStatus("COOKING"), 6000);
      setTimeout(() => setCurrentStatus("DELIVERY"), 9000);
      setTimeout(() => setCurrentStatus("DELIVERED"), 12000);

      // Clear Form
      setOrder({
        customerName: "",
        item: "",
        amount: ""
      });

      setTimeout(() => {
        setSuccess(false);
      }, 3000);

    } catch (error) {
      console.error("POST ERROR:", error);

      if (error.response) {
        console.log("Status:", error.response.status);
        console.log("Data:", error.response.data);
      }

      alert("❌ Failed to place order");
    }
  };

  return (
    <div className="app-bg">

      <div className="container py-5">

        <h1 className="logo text-center">
          🍔 FoodHub
        </h1>

        <p className="subtitle text-center">
          Fast • Fresh • Delicious
        </p>

        {success && (
          <div className="alert alert-success text-center">
            ✅ Order Placed Successfully!
          </div>
        )}

        {/* Order Form */}

        <div className="order-card">

          <h2 className="mb-4 text-center">
            Place Your Order
          </h2>

          <div className="input-group mb-3">

            <span className="input-group-text">
              <i className="bi bi-person-fill"></i>
            </span>

            <input
              type="text"
              className="form-control"
              placeholder="Customer Name"
              name="customerName"
              value={order.customerName}
              onChange={handleChange}
            />

          </div>

          <div className="input-group mb-3">

            <span className="input-group-text">
              <i className="bi bi-basket-fill"></i>
            </span>

            <input
              type="text"
              className="form-control"
              placeholder="Food Item"
              name="item"
              value={order.item}
              onChange={handleChange}
            />

          </div>

          <div className="input-group mb-4">

            <span className="input-group-text">
              <i className="bi bi-currency-rupee"></i>
            </span>

            <input
              type="number"
              className="form-control"
              placeholder="Amount"
              name="amount"
              value={order.amount}
              onChange={handleChange}
            />

          </div>

          <button
            className="btn order-btn w-100"
            onClick={placeOrder}
          >
            <i className="bi bi-bag-check-fill"></i> Place Order
          </button>

        </div>

        {/* Recent Orders */}

        <div className="recent-orders mt-5">

          <h2 className="text-center text-white mb-4">
            📋 Recent Orders
          </h2>

          <table className="table table-dark table-hover">

            <thead>
              <tr>
                <th>ID</th>
                <th>Customer</th>
                <th>Food</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {orders.length > 0 ? (

                orders.map((o) => (

                  <tr key={o.id}>
                    <td>{o.id}</td>
                    <td>{o.customerName}</td>
                    <td>{o.item}</td>
                    <td>₹{o.amount}</td>
                    <td>
                      <span className="badge bg-success">
                        {o.status}
                      </span>
                    </td>
                  </tr>

                ))

              ) : (

                <tr>
                  <td colSpan="5" className="text-center">
                    No Orders Found
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* Order Tracking */}

        <div className="tracking-card mt-5">

          <h2 className="text-center mb-4">
            📦 Order Tracking
          </h2>

          <div className={currentStatus === "PLACED" ? "step active" : "step"}>
            ✅ Order Placed
          </div>

          <div className="line"></div>

          <div className={currentStatus === "PREPARING" ? "step active" : "step"}>
            👨‍🍳 Preparing
          </div>

          <div className="line"></div>

          <div className={currentStatus === "COOKING" ? "step active" : "step"}>
            🍳 Cooking
          </div>

          <div className="line"></div>

          <div className={currentStatus === "DELIVERY" ? "step active" : "step"}>
            🛵 Out For Delivery
          </div>

          <div className="line"></div>

          <div className={currentStatus === "DELIVERED" ? "step active" : "step"}>
            🏠 Delivered
          </div>

        </div>

      </div>

    </div>
  );
}

export default App;