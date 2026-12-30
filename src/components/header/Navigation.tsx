import { Link } from "react-router-dom";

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
      <ul className="flex items-center gap-7">
        {navigation.map((item) => (
          <li key={item.href}>
            <Link to={item.href} className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--brand)]">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
