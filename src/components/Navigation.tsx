import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import logoImg from "@/assets/brand/logo.svg";

export default function Navigation() {
  const { pathname } = useLocation();
  const [lang, setLang] = useState("en");
  
  const t = (en: string, np: string) => lang === "en" ? en : np;

  const navLinks = [
    { to: "/monasteries", label: t("Monasteries", "गुम्बा") },
    { to: "/map", label: t("Map", "नक्सा") },
    { to: "/archives", label: t("Archives", "अभिलेख") },
    { to: "/calendar", label: t("Calendar", "क्यालेन्डर") },
    { to: "/travel", label: t("Travel", "यात्रा") },
    { to: "/contributions", label: t("Contribute", "योगदान") },
    { to: "/about", label: t("About", "बारेमा") },
    { to: "/contact", label: t("Contact", "सम्पर्क") },
  ];

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border bg-gradient-to-r from-yellow-300 to-yellow-600">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3 group hover:scale-110 transition-all">
            <img 
              src={logoImg} 
              alt="Monastery360 Logo" 
              className="w-8 h-8 transition-transform group"
            />
            <span className="font-bold text-xl bg-gradient-to-r from-primary to-yellow-950 bg-clip-text text-transparent">
              Monastery360
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  "px-3 py-2 rounded-lg transition-all duration-300 hover:bg-muted",
                  pathname.startsWith(link.to)
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-white hover:text-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="prayer-button text-sm"
            >
              {t("Sign in", "साइन इन")}
            </Link>
            
            <button
              onClick={() => setLang(l => l === "en" ? "np" : "en")}
              className="px-3 py-1 rounded-lg bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-all duration-300 text-sm font-medium"
              aria-label="Toggle language"
            >
              {lang === "en" ? "EN/नेपाली" : "NP/EN"}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}