export default function AdminDashboardPage() {
  const stats = [
    { label: "Total Orders", value: "—", icon: "🛒" },
    { label: "Revenue", value: "—", icon: "💰" },
    { label: "Active Products", value: "—", icon: "📦" },
    { label: "Customers", value: "—", icon: "👥" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="text-2xl mb-2">{s.icon}</div>
            <div className="text-2xl font-bold">{s.value}</div>
            <div className="text-sm text-gray-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
