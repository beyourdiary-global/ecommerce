import Link from "next/link";

export default function StorefrontLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="font-bold text-xl">Store</Link>
          <nav className="flex gap-6 text-sm text-gray-600">
            <Link href="/shop" className="hover:text-gray-900">Shop</Link>
            <Link href="/cart" className="hover:text-gray-900">Cart</Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-gray-100 py-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Commerce OS
      </footer>
    </div>
  );
}
