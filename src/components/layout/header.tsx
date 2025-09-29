"use client";

import React from "react";
import Link from "next/link";
import { LayoutGrid, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { CartIndicator } from "@/components/cart/cart-indicator";
import { SITE_CONFIG } from "@/lib/constants";

type NavigationLink = {
  href: string;
  label: string;
  icon?: React.ReactNode;
};

const navigationLinks: NavigationLink[] = [
  { href: "/products", label: "Products" },
  {
    href: "/orders",
    label: "Provider Portal",
    icon: <LayoutGrid className="h-4 w-4" />,
  },
];

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container px-6 flex h-16 items-center justify-between">
        <div className="flex gap-6 md:gap-10">
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-bold inline-block">{SITE_CONFIG.name}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navigationLinks.map((link, index) => (
              <React.Fragment key={link.href}>
                <Link
                  href={link.href}
                  className="flex items-center gap-2 text-lg font-medium transition-colors hover:text-primary"
                >
                  {link.icon}
                  {link.label}
                </Link>
                {index < navigationLinks.length - 1 && (
                  <Separator orientation="vertical" className="h-6" />
                )}
              </React.Fragment>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <CartIndicator />

          {/* Mobile Navigation */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="Open Menu"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <nav className="flex flex-col gap-4">
                {navigationLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center gap-2 text-lg font-medium transition-colors hover:text-primary"
                  >
                    {link.icon}
                    {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
