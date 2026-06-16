export default function POSLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="bg-gray-800 border-b border-gray-700 px-6 py-3 flex items-center justify-between">
        <span className="font-bold text-lg">🏪 Commerce OS — POS</span>
        <span className="text-sm text-gray-400">Offline-ready</span>
      </header>
      <main>{children}</main>
    </div>
  );
}
