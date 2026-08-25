"use client";

import { NavMenuItemRow } from "@/components/navigation/NavMenuItemRow";
import type { DropdownMenuConfig } from "@/data/navigation/navigationTypes";

type NavigationDropdownProps = {
  id?: string;
  config: DropdownMenuConfig;
  active: boolean;
  activeHref?: string;
  onClose: () => void;
};

/**
 * Generic medium dropdown panel driven by a {@link DropdownMenuConfig}
 * (Company, Resources). Only outputs the panel itself; positioning is handled
 * by the relative wrapper rendered by the Navbar.
 */
export function NavigationDropdown({
  id,
  config,
  active,
  activeHref,
  onClose,
}: NavigationDropdownProps) {
  return (
    <div
      id={id}
      className={`nav-panel nav-drop-panel desktop-mega-menu ${active ? "nav-panel-active" : ""}`}
      role="region"
      aria-label="Navigation menu"
    >
      <div className="nav-drop-items">
        {config.items.map((item) => (
          <NavMenuItemRow
            key={item.id}
            item={item}
            active={activeHref === item.href}
            onNavigate={onClose}
          />
        ))}
      </div>
    </div>
  );
}
