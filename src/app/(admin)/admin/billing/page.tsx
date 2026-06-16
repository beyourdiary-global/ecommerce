import { ModuleGate, ModuleDisabledBanner } from "@/components/module-gate";

const BILLING_ENABLED = true;

export default function BillingPage() {
  return (
    <ModuleGate
      enabled={BILLING_ENABLED}
      module="BILLING"
      fallback={<ModuleDisabledBanner label="Subscription Billing" />}
    >
      <div>
        <h1 className="text-2xl font-bold mb-6">Billing</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {[
            { name: "Starter", price: "RM 99", features: ["1 Store", "Basic Analytics", "Email Support"] },
            { name: "Growth", price: "RM 299", features: ["3 Stores", "Social Commerce", "POS", "Priority Support"] },
            { name: "Enterprise", price: "Custom", features: ["Unlimited Stores", "All Modules", "Dedicated Support", "SLA"] },
          ].map((plan) => (
            <div key={plan.name} className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="font-bold text-lg">{plan.name}</h3>
              <div className="text-2xl font-bold mt-2 mb-4">{plan.price}<span className="text-sm font-normal text-gray-500">/mo</span></div>
              <ul className="space-y-2">
                {plan.features.map((f) => (
                  <li key={f} className="text-sm text-gray-600 flex gap-2">
                    <span className="text-green-500">✓</span>{f}
                  </li>
                ))}
              </ul>
              <button className="mt-5 w-full py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50">
                Select Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </ModuleGate>
  );
}
