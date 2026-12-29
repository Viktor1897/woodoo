"use client";

import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

type NavigationLinkProps = Omit<ComponentPropsWithoutRef<typeof Link>, "href"> & { href: string };

/**
 * Menu link to a page or its section, like "/#locations".
 * The router does nothing when the address stays the same, so a second click
 * on a section or the logo has to scroll by hand.
 */
export function NavigationLink({ href, onClick, ...props }: NavigationLinkProps) {
  return (
    <Link
      {...props}
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

        const { hash, pathname, href: target } = e.currentTarget;
        if (pathname !== window.location.pathname) return;
        if (target === window.location.href) e.preventDefault();

        // The next frame: the mobile menu has closed and no longer locks the scroll
        requestAnimationFrame(() => {
          if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
          else window.scrollTo({ top: 0 });
        });
      }}
    />
  );
}
