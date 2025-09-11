export default function Home() {
  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white py-4 px-6 shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          {/* Logo — takes 25% width */}
          <div className="w-1/4">
            <img
            src="/logo.png"
            alt="Father’s Media"
            className="h-16 md:h-18 object-contain"/>

          </div>

          {/* Navigation links — take remaining space */}
          <nav className="flex-1 flex justify-end gap-8 text-gray-700 text-sm">
            {["Home", "Our Services", "About Us", "Contact Us"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().split(" ")[0]}`}
                className="hover:text-black transition"
              >
                {link}
              </a>
            ))}
            <a
              href="#enquiry"
              className="ml-4 rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold hover:bg-gray-50"
            >
              Enquiry
            </a>
          </nav>
        </div>
      </header>

      <main className="min-h-screen bg-white text-gray-900">
        {/* Hero Section */}
        <section
          id="home"
          className="flex flex-col items-center justify-center text-center py-20 px-6"
        >
          <img
            src="/hero.png"
            alt="Father's Media Banner"
            className="h-20 mb-4"
          />
          <h1 className="text-4xl font-bold mb-2">Father’s Media</h1>
          <p className="text-lg text-gray-600 mb-6">
            Crafting Digital Presence with Creativity & Strategy
          </p>
          <a
            href="#pricing"
            className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
          >
            Explore Plans
          </a>
        </section>

        {/* Services */}
        <section id="services" className="py-16 px-6 max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">Our Services</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              "Brand Identity",
              "Social Media Management",
              "Influencer Marketing",
            ].map((service, i) => (
              <div
                key={i}
                className="p-6 border rounded-2xl shadow-sm hover:shadow-lg transition"
              >
                <h3 className="text-xl font-semibold mb-2">{service}</h3>
                <p className="text-gray-600">
                  We provide expert {service.toLowerCase()} solutions tailored
                  to your business needs.
                </p>
              </div>
            ))}
          </div>
        </section>

       {/* Pricing */}
<section id="pricing" className="py-16 px-6 bg-gray-50">
  <h2 className="text-3xl font-bold text-center mb-10">Plans & Pricing</h2>

  <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
    {/* Basic Plan */}
    <div className="p-6 border rounded-2xl bg-white shadow hover:shadow-lg transition flex flex-col">
      <h3 className="text-2xl font-bold mb-2">Basic</h3>
      <p className="text-xl text-gray-700 mb-4">₹15,000</p>
      <ul className="text-gray-600 mb-6 text-sm space-y-2">
        <li>✔ Brand Building (₹5,000 one-time)</li>
        <li>✔ Website (₹7,000 one-time)</li>
        <li>✔ Google Business Listing (₹2,000 one-time)</li>
        <li>✔ SEO Optimization (₹1,500 one-time)</li>
      </ul>
      <a
        href="mailto:contact@fathersmedia.com"
        className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-center"
      >
        Enquire Now
      </a>
    </div>

    {/* Standard Plan */}
    <div className="p-6 border rounded-2xl bg-white shadow hover:shadow-lg transition flex flex-col">
      <h3 className="text-2xl font-bold mb-2">Standard</h3>
      <p className="text-xl text-gray-700 mb-4">₹25,000</p>
      <ul className="text-gray-600 mb-6 text-sm space-y-2">
        <li>✔ Includes Basic Plan</li>
        <li>✔ Graphic Posts (₹200 each)</li>
        <li>✔ Editing (₹500 each)</li>
        <li>✔ Photoshoot & Video Shoot (₹1,000 one-time)</li>
        <li>✔ Posting Calendar (posts, reels, stories)</li>
        <li>✔ Content Creation & Writing (₹500 each)</li>
      </ul>
      <a
        href="mailto:contact@fathersmedia.com"
        className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-center"
      >
        Enquire Now
      </a>
    </div>

    {/* Premium Plan */}
    <div className="p-6 border rounded-2xl bg-white shadow hover:shadow-lg transition flex flex-col">
      <h3 className="text-2xl font-bold mb-2">Premium</h3>
      <p className="text-xl text-gray-700 mb-4">₹35,000</p>
      <ul className="text-gray-600 mb-6 text-sm space-y-2">
        <li>✔ Includes Standard Plan</li>
        <li>✔ Multi-Platform Media Handling (₹2,000 per platform)</li>
        <li>✔ Paid Promotions (Meta Ads, Google Ads, Instagram, YouTube, Facebook, LinkedIn)</li>
        <li>✔ Data Analysis & Monthly Reports</li>
        <li>✔ Campaign Strategy Optimization</li>
      </ul>
      <a
        href="mailto:contact@fathersmedia.in"
        className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-center"
      >
        Enquire Now
      </a>
    </div>
  </div>
</section>


        {/* Contact */}
        <section id="contact" className="py-16 px-6 max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
          <p className="mb-4 text-gray-600">
            Email us at{" "}
            <a
              href="mailto:contact@fathersmedia.com"
              className="text-blue-600 hover:underline"
            >
              contact@fathersmedia.com
            </a>
          </p>
          <p className="mb-4 text-gray-600">
            Or WhatsApp us at{" "}
            <a
              href="https://wa.me/9112059735"
              className="text-blue-600 hover:underline"
            >
              +91 91120 59735
            </a>
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center border-t text-gray-500 text-sm">
        © {new Date().getFullYear()} Father’s Media. All rights reserved.
      </footer>
    </>
  );
}
