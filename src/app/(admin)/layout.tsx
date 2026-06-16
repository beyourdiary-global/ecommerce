import Link from "next/link";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: "📊" },
  { href: "/admin/storefront", label: "Storefront Editor", icon: "🎨" },
  { href: "/admin/products", label: "Products", icon: "📦" },
  { href: "/admin/orders", label: "Orders", icon: "🛒" },
  { href: "/admin/inventory", label: "Inventory", icon: "🏭" },
  { href: "/admin/social", label: "Social Commerce", icon: "💬" },
  { href: "/admin/pos", label: "POS", icon: "🏪" },
  { href: "/admin/markets", label: "Markets", icon: "🌍" },
  { href: "/admin/billing", label: "Billing", icon: "💳" },
  { href: "/admin/settings/modules", label: "Modules", icon: "⚙️" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="w-60 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-5 border-b border-gray-100">
          <span className="font-bold text-lg tracking-tight">Commerce OS</span>
          <p className="text-xs text-gray-400 mt-0.5">Admin</p>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
