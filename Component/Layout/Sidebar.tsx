'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import { navItems } from '../Navigation/navItems';

export default function Sidebar() {
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const toggleDropdown = (title: string) => {
    setExpandedItems((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    );
  };

  return (
    <aside className="fixed left-0 top-0 h-screen overflow-y-auto bg-[#1f2937] border-r border-slate-700 sidebar_main">
      {/* Logo */}
      <div className="h-[80px] flex items-center px-8 border-b border-slate-700">
        <h2 className="text-white text-4xl font-bold">
          anez
        </h2>
      </div>

      {/* Navigation */}
      <div className="py-6">
        <p className="px-8 text-xs text-slate-400 uppercase tracking-wider mb-6">
          Main
        </p>

        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isExpanded = expandedItems.includes(item.title);

            return (
              <li key={item.title}>
                <div
                  className="w-full px-8 py-3 flex items-center justify-between text-slate-300 hover:bg-slate-800 transition"
                >
                  <Link
                    href={item.href}
                    className="flex items-center gap-3 flex-1"
                  >
                    <Icon size={18} />
                    <span>{item.title}</span>
                  </Link>
                  <div
                    onClick={() => toggleDropdown(item.title)}
                  >

                    {item.submenu && item.submenu.length > 0 && (
                      <FiChevronDown
                        size={16}
                        className={`transition-transform ${isExpanded ? 'rotate-180' : ''
                          }`}
                      />
                    )}
                  </div>
                </div>

                {/* Submenu */}
                {item.submenu && item.submenu.length > 0 && isExpanded && (
                  <ul className="bg-slate-800 border-l-2 border-slate-700">
                    {item.submenu.map((subitem) => (
                      <li key={subitem.href}>
                        <Link
                          href={subitem.href}
                          className="block px-8 py-2 pl-12 text-slate-400 hover:text-slate-200 hover:bg-slate-700 transition text-sm"
                        >
                          {subitem.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}