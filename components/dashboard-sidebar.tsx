'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiFileText, FiHome } from 'react-icons/fi';

const navLinks = [
  { name: 'Home', href: '/dashboard', icon: FiHome },
  { name: 'Pages', href: '/dashboard/pages', icon: FiFileText },
];

export default function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full h-screen bg-gray-100 border-r border-gray-200 py-6 px-3 col-span-1">
      <nav className="space-y-1">
        {navLinks.map(({ name, href, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={name}
              href={href}
              className={`flex items-center gap-3 px-3 py-2 rounded text-sm font-medium ${
                active
                  ? 'bg-pink-600 text-white'
                  : 'text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Icon className="w-5 h-5" />
              {name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}