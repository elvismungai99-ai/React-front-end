import PropTypes from "prop-types";

function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      value={search}
      placeholder="Search products..."
      onChange={(e) => setSearch(e.target.value)}
      className="w-full max-w-sm rounded-xl border border-slate-300 bg-white px-4 py-2 text-slate-900 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-indigo-400 dark:focus:ring-indigo-500"
    />
  );
}

SearchBar.propTypes = {
  search: PropTypes.string.isRequired,
  setSearch: PropTypes.func.isRequired,
};

export default SearchBar;