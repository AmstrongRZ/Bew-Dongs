import { Link } from "react-router-dom";

export default function Header({ cartCount = 1 }) {
  return (
    <header className="flex items-center justify-end w-full">
      <Link
        to="/keranjang"
        aria-label={`View cart, ${cartCount} item${cartCount === 1 ? "" : "s"}`}
        className="relative flex items-center justify-center size-12 rounded-lg bg-brand-accent shadow-sm transition-transform hover:scale-105 active:scale-95"
      >
        <svg
          width="27"
          height="24"
          viewBox="0 0 27 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M1 1H4.5L7.7 15.5C7.9 16.4 8.7 17 9.6 17H21.4C22.3 17 23.1 16.4 23.3 15.5L25.5 6H6"
            stroke="#002720"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="10" cy="21" r="2" fill="#002720" />
          <circle cx="20" cy="21" r="2" fill="#002720" />
        </svg>
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 flex items-center justify-center size-4 rounded-full bg-red-500 text-[10px] font-medium text-white">
            {cartCount}
          </span>
        )}
      </Link>
    </header>
  );
}
