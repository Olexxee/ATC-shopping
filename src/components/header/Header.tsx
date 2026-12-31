import { User } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../ui/Button";
import { Container } from "../layout/Container";
import { CartButton, HeaderActions } from "./HeaderActions";
import { Logo } from "./Logo";
import { MobileMenuButton } from "./MobileMenuButton";
import { MobileNavigation } from "./MobileNavigation";
import { Navigation } from "./Navigation";
import { AnnouncementBar } from "./AnnouncementBar";
import CartDrawer from "../cart/CartDrawer";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-white/95 backdrop-blur">
        <Container>
          <div className="flex min-h-16 items-center justify-between gap-3">
            <Logo />
            <div className="hidden lg:block">
              <Navigation />
            </div>
            <div className="flex shrink-0 items-center">
              <div className="hidden sm:block">
                <HeaderActions onCartClick={() => setCartDrawerOpen(true)} />
              </div>
              <div className="flex items-center gap-1 sm:hidden">
                <CartButton onClick={() => setCartDrawerOpen(true)} />
                <Button
                  variant="ghost"
                  size="icon"
                  rounded="full"
                  aria-label="Account"
                  onClick={() => navigate("/account")}
                >
                  <User size={20} strokeWidth={1.8} />
                </Button>
              </div>
              <div className="lg:hidden">
                <MobileMenuButton
                  open={mobileMenuOpen}
                  onClick={() => setMobileMenuOpen((current) => !current)}
                />
              </div>
            </div>
          </div>
        </Container>
        <MobileNavigation
          open={mobileMenuOpen}
          onNavigate={() => setMobileMenuOpen(false)}
        />
      </header>
      <CartDrawer open={cartDrawerOpen} onClose={() => setCartDrawerOpen(false)} />
    </>
  );
}
