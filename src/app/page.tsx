import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-4xl font-bold tracking-tight">Commerce OS</h1>
      <p className="text-gray-500 text-lg">Omnichannel · Multi-tenant · SaaS</p>
      <div className="flex gap-4 mt-4">
        <Link
          href="/admin"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Admin Dashboard
        </Link>
        <Link
          href="/pos"
          className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
        >
          POS App
        </Link>
      </div>
    </main>
  );
}
