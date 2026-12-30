import { Link } from "react-router-dom";

const navigation = [
  { label: "Shop", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "Brands", href: "/brands" },
  { label: "Shipping", href: "/shipping" },
  { label: "Source a product", href: "/sourcing" },
];

interface MobileNavigationProps {
  open: boolean;
}

export function MobileNavigation({ open }: MobileNavigationProps) {
  if (!open) return null;
  return (
    <div className="border-t border-[var(--border)] bg-white lg:hidden">
      <nav aria-label="Mobile navigation" className="px-4 py-3 sm:px-6">
        <ul>
          {navigation.map((item) => (
            <li key={item.href}>
              <Link to={item.href} className="block border-b border-[var(--border)] py-4 text-sm font-medium text-[var(--text-primary)] last:border-b-0">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
