"use client";

import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

type NavigationLinkProps = Omit<ComponentPropsWithoutRef<typeof Link>, "href"> & { href: string };

/** GitHub Pages serves the home page at "/woodoo/", while its links say "/woodoo" */
const trimSlash = (path: string) => path.replace(/\/$/, "");

/**
 * Menu link to a page or its section, like "/#locations".
 * The router can skip the scroll when the page stays the same, for example on
 * a second click, so moves within the page are handled here.
 */
export function NavigationLink({ href, onClick, ...props }: NavigationLinkProps) {
  return (
    <Link
      {...props}
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

        const { hash, pathname } = e.currentTarget;
        if (trimSlash(pathname) !== trimSlash(window.location.pathname)) return;

        e.preventDefault();
        if (hash !== window.location.hash) {
          window.history.pushState(null, "", window.location.pathname + hash);
        }

        // The next frame: the mobile menu has closed and no longer locks the scroll
        requestAnimationFrame(() => {
          if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
          else window.scrollTo({ top: 0 });
        });
      }}
    />
  );
}
