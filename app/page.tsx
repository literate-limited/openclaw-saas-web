'use client';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      {/* Header */}
      <header className="border-b border-slate-700 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="text-2xl font-bold">🤖 OpenClaw</div>
          <a href="#pricing" className="px-6 py-2 bg-blue-600 rounded-lg hover:bg-blue-700">
            Get Started
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Your Own AI Employee
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto">
            Deploy a smart, autonomous agent directly to your Telegram, Slack, or WhatsApp. 
            We handle everything — deployment, security, training, and 24/7 monitoring.
          </p>
          <button className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700">
            Start Free Consultation
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-12 text-center">Why OpenClaw SaaS?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-slate-700 p-8 rounded-lg">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold mb-4">Set & Forget</h3>
            <p className="text-slate-300">
              Sign up, pay setup fee, done. Your agent lives in your inbox within 48 hours. We handle all infrastructure, updates, and monitoring.
            </p>
          </div>
          <div className="bg-slate-700 p-8 rounded-lg">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-bold mb-4">Safety First</h3>
            <p className="text-slate-300">
              All financial decisions require your approval. Dangerous operations need signed waivers. You stay in control.
            </p>
          </div>
          <div className="bg-slate-700 p-8 rounded-lg">
            <div className="text-4xl mb-4">📚</div>
            <h3 className="text-xl font-bold mb-4">Hands-On Training</h3>
            <p className="text-slate-300">
              We teach you how to talk to your agent, maximize productivity, and integrate it into your workflow.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-12 text-center">How It Works</h2>
        <div className="space-y-6">
          <div className="flex gap-6 items-start">
            <div className="text-3xl font-bold text-blue-500 flex-shrink-0">1</div>
            <div>
              <h3 className="text-xl font-bold mb-2">Sign Up & Choose Your Channel</h3>
              <p className="text-slate-300">Tell us which messaging platform you use (Telegram, Slack, WhatsApp, Discord, etc.)</p>
            </div>
          </div>
          <div className="flex gap-6 items-start">
            <div className="text-3xl font-bold text-blue-500 flex-shrink-0">2</div>
            <div>
              <h3 className="text-xl font-bold mb-2">We Deploy & Customize</h3>
              <p className="text-slate-300">We spin up a secure VPS, configure your agent with safety guardrails, and integrate it with your chosen channel.</p>
            </div>
          </div>
          <div className="flex gap-6 items-start">
            <div className="text-3xl font-bold text-blue-500 flex-shrink-0">3</div>
            <div>
              <h3 className="text-xl font-bold mb-2">Training & Handoff</h3>
              <p className="text-slate-300">Onboarding call walks you through how to use your agent, what it can do, and how to get the most out of it.</p>
            </div>
          </div>
          <div className="flex gap-6 items-start">
            <div className="text-3xl font-bold text-blue-500 flex-shrink-0">4</div>
            <div>
              <h3 className="text-xl font-bold mb-2">We Handle Everything Else</h3>
              <p className="text-slate-300">Updates, security patches, monitoring, and 24/7 support. You just use your agent.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-12 text-center">Simple Pricing</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-slate-700 p-8 rounded-lg border border-slate-600">
            <h3 className="text-2xl font-bold mb-4">Setup Fee</h3>
            <p className="text-5xl font-bold mb-6">$2,500</p>
            <ul className="space-y-3 mb-8 text-slate-300">
              <li>✓ Full VPS deployment</li>
              <li>✓ Agent configuration & customization</li>
              <li>✓ Messaging integration (your choice)</li>
              <li>✓ Safety guardrails configured</li>
              <li>✓ Onboarding & training call</li>
            </ul>
          </div>
          <div className="bg-blue-600 p-8 rounded-lg border-2 border-blue-500">
            <h3 className="text-2xl font-bold mb-4">Monthly</h3>
            <p className="text-5xl font-bold mb-6">$1,000</p>
            <ul className="space-y-3 mb-8">
              <li>✓ Infrastructure & hosting</li>
              <li>✓ Security updates & patches</li>
              <li>✓ 24/7 monitoring & uptime</li>
              <li>✓ Email support</li>
              <li>✓ Scaling as you grow</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Safety & Trust */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-12 text-center">Safety & Trust</h2>
        <div className="bg-slate-700 p-8 rounded-lg">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">💳 Financial Decisions Require Approval</h3>
              <p className="text-slate-300">
                Your agent can't send money, charge customers, or incur costs without your explicit go-ahead. We pause and ask first.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">⚠️ Dangerous Ops Need Waivers</h3>
              <p className="text-slate-300">
                Destructive actions (deleting data, accessing external APIs, etc.) require you to sign off. Full transparency.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">📋 Complete Audit Trail</h3>
              <p className="text-slate-300">
                Every decision, every action, every approval logged. You always know what your agent did and why.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">🔐 Your Data, Your Control</h3>
              <p className="text-slate-300">
                We don't own your agent or your data. You do. You can always request a copy or migrate out.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold mb-6">Ready to Get Your AI Employee?</h2>
        <p className="text-xl text-slate-300 mb-8">Start with a free consultation. Let's talk about what you need.</p>
        <button className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700">
          Schedule a Demo
        </button>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center text-slate-400 text-sm">
          <p>© 2026 OpenClaw SaaS. Built for founders and teams who want AI that won't break the bank.</p>
        </div>
      </footer>
    </div>
  );
}
