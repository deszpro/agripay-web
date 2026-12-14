
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-5 md:px-16">
        <Link href="/" className="text-2xl font-bold text-green-700">
          🌱 AgriPay
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link href="#features" className="hover:text-green-700">
            Features
          </Link>
          <Link href="#about" className="hover:text-green-700">
            About
          </Link>
          <Link href="#contact" className="hover:text-green-700">
            Contact
          </Link>
        </div>

        <div className="flex gap-3">
          <Link
            href="/login"
            className="rounded-lg px-4 py-2 font-medium hover:bg-gray-100"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="rounded-lg bg-green-700 px-5 py-2 font-semibold text-white hover:bg-green-800"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="grid items-center gap-12 bg-green-50 px-6 py-20 md:grid-cols-2 md:px-16 md:py-28">
        <div>
          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
            Digital Finance for Agriculture
          </span>

          <h1 className="mt-7 text-4xl font-bold leading-tight md:text-6xl">
            Empowering Farmers Through
            <span className="text-green-700"> Digital Finance.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
            AgriPay makes agricultural payments, cooperative
            management, and financial transactions easier,
            faster, and more transparent.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/register"
              className="rounded-lg bg-green-700 px-7 py-3 font-semibold text-white hover:bg-green-800"
            >
              Get Started →
            </Link>

            <Link
              href="#features"
              className="rounded-lg border border-green-700 px-7 py-3 font-semibold text-green-800 hover:bg-green-100"
            >
              Explore Features
            </Link>
          </div>
        </div>

        <div className="flex min-h-80 items-center justify-center rounded-3xl bg-green-700 p-8 text-center text-white shadow-xl">
          <div>
            <div className="text-8xl">🌾</div>
            <h2 className="mt-6 text-3xl font-bold">
              Growing Together
            </h2>
            <p className="mt-3 text-green-100">
              Connecting farmers, cooperatives, and buyers.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-6 py-20 md:px-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold md:text-4xl">
            Everything Agriculture Needs
          </h2>
          <p className="mt-4 text-gray-600">
            One platform for managing agricultural financial activities.
          </p>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-3">
          <Feature
            icon="💳"
            title="Digital Payments"
            description="Track agricultural payments and transaction records in one place."
          />

          <Feature
            icon="👨‍🌾"
            title="Farmer Management"
            description="Manage farmer profiles, cooperative members, and agricultural records."
          />

          <Feature
            icon="📊"
            title="Financial Reports"
            description="Monitor sales, payments, and financial performance through reports."
          />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-gray-50 px-6 py-20 text-center md:px-16">
        <h2 className="text-3xl font-bold">
          Building a Stronger Agricultural Economy
        </h2>
        <p className="mx-auto mt-5 max-w-3xl leading-8 text-gray-600">
          AgriPay Ethiopia aims to improve financial transparency
          and digital financial management across the agricultural
          value chain by connecting farmers, cooperatives, and buyers.
        </p>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-green-950 px-6 py-10 text-center text-white">
        <h2 className="text-2xl font-bold">🌱 AgriPay Ethiopia</h2>
        <p className="mt-3 text-green-100">
          Digital financial solutions for Ethiopian agriculture.
        </p>
        <p className="mt-6 text-sm text-green-200">
          © 2026 AgriPay Ethiopia. All rights reserved.
        </p>
      </footer>

    </main>
  );
}

function Feature({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="text-4xl">{icon}</div>
      <h3 className="mt-5 text-xl font-bold">{title}</h3>
      <p className="mt-3 leading-7 text-gray-600">{description}</p>
    </div>
  );
}
