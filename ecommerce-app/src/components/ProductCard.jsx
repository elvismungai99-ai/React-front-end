import PropTypes from "prop-types";

function ProductCard({ product, addToCart }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-slate-900">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="mb-4 h-48 w-full rounded-2xl object-cover"
      />

      <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-slate-100">
        {product.title}
      </h3>

      <p className="mb-1 text-indigo-600 dark:text-indigo-300">
        ${product.price}
      </p>

      <p className="mb-4 text-sm uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {product.category}
      </p>

      <button
        onClick={() => addToCart(product)}
        className="w-full rounded-2xl bg-slate-900 px-4 py-2 text-white shadow-sm transition hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
      >
        Add To Cart
      </button>
    </div>
  );
}

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.oneOfType([
      PropTypes.number,
      PropTypes.string,
    ]).isRequired,
    thumbnail: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    category: PropTypes.string.isRequired,
  }).isRequired,
  addToCart: PropTypes.func.isRequired,
};

export default ProductCard;