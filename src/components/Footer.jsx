const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "Menu", href: "#menu" },
    { label: "About us", href: "#about" },
    { label: "Coffee", href: "#coffee" },
    { label: "Reviews", href: "#reviews" },
  ];

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#4b2419] px-6 pb-8 pt-20 text-white sm:px-10 lg:px-14 xl:px-20"
    >
      {/* Decorative Circles */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/5" />

      <div className="pointer-events-none absolute -bottom-60 -left-40 h-[550px] w-[550px] rounded-full border border-white/5" />

      <div className="relative z-10 mx-auto max-w-[1500px]">
        {/* Top CTA */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-12 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#b3a17f]">
              Stay Connected
            </p>

            <h2 className="mt-4 max-w-2xl font-serif text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Good coffee.
              <span className="block text-[#b3a17f]">
                Better moments.
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-6 text-white/55 sm:text-base">
              Get coffee inspiration, new blends and special offers delivered
              straight to your inbox.
            </p>
          </div>

          {/* Newsletter */}
          <form
            onSubmit={(event) => {
              event.preventDefault();
            }}
            className="flex w-full max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              placeholder="Your email address"
              className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/10 px-5 py-3.5 text-sm text-white outline-none placeholder:text-white/35 transition focus:border-[#b3a17f]"
            />

            <button
              type="submit"
              className="rounded-full bg-[#eee8dc] px-6 py-3.5 text-sm font-bold text-[#4b2419] transition duration-300 hover:-translate-y-1 hover:bg-white"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* Main Footer */}
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr]">
          {/* Brand */}
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-3"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#eee8dc] text-[#4b2419]">
                <svg
                  viewBox="0 0 80 80"
                  className="h-10 w-10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M40 7C22 7 8 18 8 35C8 51 22 66 40 73C58 66 72 51 72 35C72 18 58 7 40 7Z"
                    fill="currentColor"
                  />

                  <path
                    d="M40 12C34 22 30 32 30 43C30 55 35 65 40 70"
                    stroke="#b3a17f"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                  <path
                    d="M39 27C47 21 55 18 64 19"
                    stroke="#b3a17f"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                  <path
                    d="M35 38C27 33 20 32 13 34"
                    stroke="#b3a17f"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                  <path
                    d="M38 50C47 45 56 43 65 45"
                    stroke="#b3a17f"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div>
                <h3 className="font-serif text-2xl font-black">
                  MJ COFFEE
                </h3>

                <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#b3a17f]">
                  Crafted with passion
                </p>
              </div>
            </a>

            <p className="mt-6 max-w-sm text-sm leading-6 text-white/50">
              Premium coffee made for slow mornings, meaningful conversations
              and everything in between.
            </p>

            {/* Social Icons */}
            <div className="mt-7 flex gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/70 transition hover:-translate-y-1 hover:bg-[#eee8dc] hover:text-[#4b2419]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                >
                  <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />

                  <circle
                    cx="12"
                    cy="12"
                    r="4"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />

                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="currentColor"
                  />
                </svg>
              </a>

              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/70 transition hover:-translate-y-1 hover:bg-[#eee8dc] hover:text-[#4b2419]"
              >
                <span className="text-lg font-bold">f</span>
              </a>

              <a
                href="#"
                aria-label="Twitter"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/70 transition hover:-translate-y-1 hover:bg-[#eee8dc] hover:text-[#4b2419]"
              >
                <span className="text-sm font-bold">𝕏</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#b3a17f]">
              Explore
            </h3>

            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-block text-sm text-white/55 transition hover:translate-x-1 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#b3a17f]">
              Information
            </h3>

            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href="#"
                  className="text-sm text-white/55 transition hover:text-white"
                >
                  Our Story
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-sm text-white/55 transition hover:text-white"
                >
                  Privacy Policy
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-sm text-white/55 transition hover:text-white"
                >
                  Terms & Conditions
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-sm text-white/55 transition hover:text-white"
                >
                  Shipping & Returns
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#b3a17f]">
              Contact
            </h3>

            <div className="mt-5 space-y-4">
              <a
                href="mailto:hello@mjcoffee.com"
                className="block text-sm leading-6 text-white/55 transition hover:text-white"
              >
                hello@mjcoffee.com
              </a>

              <a
                href="tel:+919999999999"
                className="block text-sm text-white/55 transition hover:text-white"
              >
                +91 99999 99999
              </a>

              <p className="text-sm leading-6 text-white/55">
                24 Coffee Street,
                <br />
                Surat, Gujarat, India
              </p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/35 sm:flex-row sm:items-center">
          <p>
            © {currentYear} MJ Coffee. All rights reserved.
          </p>

          <p>
            Crafted with coffee & passion.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;