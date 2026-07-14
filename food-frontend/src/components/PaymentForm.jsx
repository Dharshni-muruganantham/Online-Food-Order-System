import API from "../services/api";

const handleSubmit = async (e) => {
    e.preventDefault();

    const order = {
        customerName,
        item,
        amount
    };

    try {
        await API.post("/", order);
        alert("Order placed successfully");
    } catch (err) {
        console.log(err);
        alert("Failed to place order");
    }
};