import { NavLink } from "react-router-dom";

const navigation = [
  { label: "Shop", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "Brands", href: "/brands" },
  { label: "Shipping", href: "/shipping" },
  { label: "Source a product", href: "/sourcing" },
];

export function Navigation() {
  return (
    <nav aria-label="Main navigation">
      <ul className="flex items-center gap-4 xl:gap-6">
        {navigation.map((item) => (
          <li key={item.href}>
            <NavLink
              to={item.href}
              className={({ isActive }) =>
                `whitespace-nowrap border-b-2 py-6 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-[var(--accent)] text-[var(--brand)]"
                    : "border-transparent text-[var(--text-secondary)] hover:text-[var(--brand)]"
                }`
              }
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
