export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Developer Tools
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Track GitHub Actions Costs{" "}
          <span className="text-[#58a6ff]">Per Repo & Workflow</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Stop guessing where your GitHub Actions budget goes. Get instant,
          detailed cost breakdowns by repository and workflow — so your team
          can optimize spend and ship faster.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get Started — $12/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">
          Cancel anytime. No contracts.
        </p>

        {/* Feature highlights */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-2xl mb-3">📊</div>
            <h3 className="text-white font-semibold mb-2">Per-Workflow Breakdown</h3>
            <p className="text-sm text-[#8b949e]">
              See exactly which workflows consume the most minutes and cost the most money.
            </p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-2xl mb-3">🗂️</div>
            <h3 className="text-white font-semibold mb-2">Repository Insights</h3>
            <p className="text-sm text-[#8b949e]">
              Compare spending across all your repos and identify the biggest cost drivers.
            </p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-2xl mb-3">📈</div>
            <h3 className="text-white font-semibold mb-2">Historical Trends</h3>
            <p className="text-sm text-[#8b949e]">
              Track usage over time and catch cost spikes before they hit your bill.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-4">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$12</p>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            <li className="flex items-center gap-2">
              <span className="text-[#58a6ff]">✓</span> Unlimited repositories
            </li>
            <li className="flex items-center gap-2">
              <span className="text-[#58a6ff]">✓</span> Full workflow cost breakdown
            </li>
            <li className="flex items-center gap-2">
              <span className="text-[#58a6ff]">✓</span> Historical usage trends
            </li>
            <li className="flex items-center gap-2">
              <span className="text-[#58a6ff]">✓</span> Interactive dashboards
            </li>
            <li className="flex items-center gap-2">
              <span className="text-[#58a6ff]">✓</span> Cancel anytime
            </li>
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">How does it connect to GitHub?</h3>
            <p className="text-sm text-[#8b949e]">
              You authenticate via GitHub OAuth. We use the GitHub API to fetch your Actions
              usage data — read-only access, no code is ever accessed.
            </p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">Which GitHub plans are supported?</h3>
            <p className="text-sm text-[#8b949e]">
              Works with GitHub Free, Pro, Team, and Enterprise Cloud. Any plan that
              includes GitHub Actions billing data is supported.
            </p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">Can I cancel my subscription?</h3>
            <p className="text-sm text-[#8b949e]">
              Yes, cancel anytime from your billing portal. You keep access until the end
              of your current billing period — no questions asked.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-sm text-[#8b949e]">
        © {new Date().getFullYear()} GitHub Action Cost Breakdown. All rights reserved.
      </footer>
    </main>
  );
}
