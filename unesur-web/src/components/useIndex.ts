import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import {
  getActiveSection,
  navConfig,
  type NavSection,
  type NavSectionGroup,
} from './navigation/navConfig';

const isNavSectionGroup = (section: NavSection): section is NavSectionGroup =>
  'children' in section;

export function useIndex() {
  const { pathname } = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const academiaSection = navConfig.find(isNavSectionGroup);
  const isAcademiaActive =
    academiaSection?.children.some((child) => 'path' in child && pathname === child.path) ?? false;

  const activeSection = getActiveSection(pathname);

  return {
    dropdownOpen,
    drawerOpen,
    dropdownRef,
    isAcademiaActive,
    activeSection,
    openDrawer: () => setDrawerOpen(true),
    closeDrawer: () => setDrawerOpen(false),
    toggleDropdown: () => setDropdownOpen((prev) => !prev),
    closeDropdown: () => setDropdownOpen(false),
  };
}
