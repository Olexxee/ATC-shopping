import { Link } from "react-router-dom";

export function AnnouncementBar() {
  return (
    <div className="bg-[var(--surface-dark)] text-white">
      <div className="mx-auto flex min-h-9 max-w-[1440px] items-center justify-center px-4 text-center text-xs font-medium tracking-wide sm:px-6 lg:px-8">
        <p>
          Shop global products. Delivered across Nigeria.
          <Link to="/shipping" className="ml-2 font-semibold text-[var(--accent)] underline underline-offset-4 transition-opacity hover:opacity-80">
            Explore shipping
          </Link>
        </p>
      </div>
    </div>
  );
}
