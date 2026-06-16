import Link from "next/link";

const team = [
  { name: "Sally Foong", role: "Founder & CEO", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&facepad=3&crop=faces" },
  { name: "Ahmad Zaki", role: "Head of Product", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&facepad=3&crop=faces" },
  { name: "Li Ming", role: "Creative Director", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&facepad=3&crop=faces" },
];

const stats = [
  { value: "50,000+", label: "Happy Customers" },
  { value: "1,200+", label: "Products" },
  { value: "15+", label: "Countries Shipped" },
  { value: "4.9★", label: "Average Rating" },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gray-950 text-white py-28">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1600&fit=crop')" }}
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-4">Our Story</p>
          <h1 className="text-5xl md:text-6xl font-black mb-6">
            We Believe in Products<br />That Last a Lifetime
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed max-w-2xl mx-auto">
            Founded in Kuala Lumpur in 2020, LUXE started with a simple mission: make premium-quality products accessible to everyone in Southeast Asia.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-100">
            {stats.map((s) => (
              <div key={s.label} className="py-10 px-6 text-center">
                <div className="text-4xl font-black text-gray-900 mb-1">{s.value}</div>
                <div className="text-sm text-gray-500">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-3">Why we exist</p>
            <h2 className="text-4xl font-black text-gray-900 mb-6">Quality shouldn't be a luxury</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We spent years frustrated by products that looked great in photos but fell apart after a few uses. So we decided to build something different — a brand that obsesses over materials, craftsmanship, and honesty.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Every product we sell is tested by our team. If we wouldn't use it every day, we won't sell it. Simple as that.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white font-semibold rounded-xl hover:bg-blue-600 transition-colors"
            >
              Shop Our Products →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=500&fit=crop" alt="Our workspace" className="rounded-2xl w-full object-cover" />
            <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=500&fit=crop" alt="Our team" className="rounded-2xl w-full object-cover mt-8" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-3">What drives us</p>
            <h2 className="text-4xl font-black text-gray-900">Our Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: "🌿", title: "Sustainability", desc: "We choose materials and suppliers that minimise environmental impact. Every order is shipped in recycled packaging." },
              { icon: "🤝", title: "Transparency", desc: "We publish our cost breakdown on every product. You'll always know what you're paying for and why." },
              { icon: "⭐", title: "Quality First", desc: "We'd rather sell fewer products and make them right. Our 30-day return policy exists because we stand behind what we sell." },
            ].map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-8 border border-gray-100">
                <span className="text-4xl">{v.icon}</span>
                <h3 className="text-xl font-bold text-gray-900 mt-4 mb-3">{v.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-3">The people behind LUXE</p>
          <h2 className="text-4xl font-black text-gray-900">Meet the Team</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          {team.map((member) => (
            <div key={member.name} className="text-center">
              <img
                src={member.image}
                alt={member.name}
                className="w-28 h-28 rounded-full object-cover mx-auto mb-4 ring-4 ring-gray-100"
              />
              <h3 className="font-bold text-gray-900">{member.name}</h3>
              <p className="text-sm text-gray-500 mt-0.5">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 py-20">
        <div className="max-w-2xl mx-auto px-4 text-center text-white">
          <h2 className="text-4xl font-black mb-4">Ready to shop?</h2>
          <p className="text-blue-100 mb-8">Join over 50,000 happy customers across Southeast Asia.</p>
          <Link
            href="/shop"
            className="inline-flex px-8 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-colors"
          >
            Browse Products →
          </Link>
        </div>
      </section>
    </div>
  );
}
