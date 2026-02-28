import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Church, User, LogIn, LogOut } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

import { fetchMe } from "@/lib/api";
import { useAuth } from "@/hooks/use-auth";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated, logout } = useAuth();

  const { data: me } = useQuery({
    queryKey: ["me"],
    queryFn: fetchMe,
    enabled: isAuthenticated,
    retry: false,
  });

  const navLinks = [
    { to: "/", label: "Fandraisana" },
    { to: "/feed", label: "Fiarahamonina" },
    { to: "/entities", label: "Sampana" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-card/90 backdrop-blur-md border-b border-border">
      <div className="container flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-gradient-gold flex items-center justify-center">
            <Church className="w-5 h-5 text-primary" />
          </div>
          <span className="font-heading text-lg font-bold text-foreground">Sampana Miaramilan'i Kristy (SMK)</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive(link.to)
                  ? "bg-gold-light text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-2">
          {isAuthenticated ? (
            <>
              <span className="text-xs text-muted-foreground hidden lg:inline">{me?.display_name || me?.email}</span>
              <Link to="/profile">
                <Button variant="ghost" size="icon">
                  <User className="w-5 h-5" />
                </Button>
              </Link>
              <Button variant="outline" size="sm" onClick={logout}>
                <LogOut className="w-4 h-4" />
                Hivoaka
              </Button>
            </>
          ) : (
            <Link to="/login">
              <Button variant="hero" size="sm">
                <LogIn className="w-4 h-4" />
                Hiditra
              </Button>
            </Link>
          )}
        </div>

        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-card animate-fade-in">
          <div className="container py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive(link.to)
                    ? "bg-gold-light text-foreground"
                    : "text-muted-foreground hover:bg-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {isAuthenticated ? (
              <>
                <Link to="/profile" onClick={() => setOpen(false)}>
                  <Button variant="outline" className="w-full mt-2">
                    <User className="w-4 h-4" />
                    Mombamomba ahy
                  </Button>
                </Link>
                <Button
                  variant="hero"
                  className="w-full"
                  onClick={() => {
                    logout();
                    setOpen(false);
                  }}
                >
                  <LogOut className="w-4 h-4" />
                  Hivoaka
                </Button>
              </>
            ) : (
              <Link to="/login" onClick={() => setOpen(false)}>
                <Button variant="hero" className="w-full mt-2">
                  <LogIn className="w-4 h-4" />
                  Hiditra
                </Button>
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
