import PropTypes from "prop-types";

function Cart({ cart, increaseQty, decreaseQty, removeItem }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition dark:border-slate-700 dark:bg-slate-900">
      <h2 className="mb-4 text-2xl font-semibold text-slate-900 dark:text-slate-100">Shopping Cart</h2>

      {cart.length === 0 && <p className="text-slate-600 dark:text-slate-300">Cart is empty</p>}

      {cart.map((item) => (
        <div key={item.id} className="mb-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-950">
          <h4 className="text-lg font-medium text-slate-900 dark:text-slate-100">{item.title}</h4>

          <p className="text-slate-700 dark:text-slate-300">
            ${item.price} × {item.quantity}
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            <button
              onClick={() => increaseQty(item.id)}
              className="rounded-full border border-slate-300 bg-white px-3 py-1 text-slate-900 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              +
            </button>

            <button
              onClick={() => decreaseQty(item.id)}
              className="rounded-full border border-slate-300 bg-white px-3 py-1 text-slate-900 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              -
            </button>

            <button
              onClick={() => removeItem(item.id)}
              className="rounded-full border border-red-300 bg-red-50 px-3 py-1 text-red-600 transition hover:bg-red-100 dark:border-red-700 dark:bg-slate-800 dark:text-red-300 dark:hover:bg-slate-700"
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Total: ${total.toFixed(2)}</h3>
    </div>
  );
}

Cart.propTypes = {
  cart: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([
        PropTypes.number,
        PropTypes.string,
      ]).isRequired,
      title: PropTypes.string.isRequired,
      price: PropTypes.number.isRequired,
      quantity: PropTypes.number.isRequired,
    })
  ).isRequired,
  increaseQty: PropTypes.func.isRequired,
  decreaseQty: PropTypes.func.isRequired,
  removeItem: PropTypes.func.isRequired,
};

export default Cart;