import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const Navbar = () => {
  const navRef = useRef(null);
  const logoRef = useRef(null);
  const menuRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const nav = navRef.current;
    const logo = logoRef.current;
    const menu = menuRef.current;

    gsap.fromTo(
      nav,
      {
        y: -100,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power4.out",
      }
    );

    gsap.fromTo(
      logo,
      {
        x: -30,
        opacity: 0,
      },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        delay: 0.2,
        ease: "power3.out",
      }
    );

    gsap.fromTo(
      menu,
      {
        x: 30,
        opacity: 0,
      },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        delay: 0.3,
        ease: "power3.out",
      }
    );

    const handleScroll = () => {
      if (window.scrollY > 60) {
        gsap.to(nav, {
          width: "calc(100% - 32px)",
          maxWidth: "1180px",
          marginTop: "12px",
          borderRadius: "999px",
          backgroundColor: "rgba(238, 232, 220, 0.88)",
          boxShadow: "0 15px 40px rgba(75, 36, 25, 0.14)",
          duration: 0.35,
          ease: "power2.out",
        });
      } else {
        gsap.to(nav, {
          width: "100%",
          maxWidth: "100%",
          marginTop: "0px",
          borderRadius: "0px",
          backgroundColor: "rgba(238, 232, 220, 0)",
          boxShadow: "0 0 0 rgba(75, 36, 25, 0)",
          duration: 0.35,
          ease: "power2.out",
        });
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (menuOpen) {
      gsap.fromTo(
        ".mobile-menu-item",
        {
          y: -15,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.08,
          ease: "power3.out",
        }
      );
    }
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleMouseEnter = (event) => {
    gsap.to(event.currentTarget, {
      y: -2,
      duration: 0.25,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = (event) => {
    gsap.to(event.currentTarget, {
      y: 0,
      duration: 0.25,
      ease: "power2.out",
    });
  };

  return (
    <>
      <header
        ref={navRef}
        className="fixed left-1/2 top-0 z-[100] -translate-x-1/2 border border-transparent px-5 py-4 lg:px-8"
      >
        <nav className="flex w-full items-center justify-between gap-8">
          {/* Logo */}
          <a
            ref={logoRef}
            href="#home"
            className="flex shrink-0 items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#4b2419] text-[#eee8dc] shadow-lg">
              <span className="text-lg">☕</span>
            </div>

            <div className="hidden sm:block">
              <h1 className="font-serif text-xl font-black leading-none tracking-tight text-[#4b2419]">
                MJ COFFEE
              </h1>

              <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.25em] text-[#4b2419]/50">
                Premium Roastery
              </p>
            </div>
          </a>

          {/* Desktop Menu */}
          <div
            ref={menuRef}
            className="hidden items-center gap-1 rounded-full border border-[#4b2419]/10 bg-white/20 p-1.5 backdrop-blur-md lg:flex"
          >
            <a
              href="#home"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="rounded-full bg-[#4b2419] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#35170f]"
            >
              Home
            </a>

            <a
              href="#menu"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="rounded-full px-5 py-2.5 text-xs font-bold text-[#4b2419] transition-colors hover:bg-[#4b2419] hover:text-white"
            >
              Menu
            </a>

            <a
              href="#about"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="rounded-full px-5 py-2.5 text-xs font-bold text-[#4b2419] transition-colors hover:bg-[#4b2419] hover:text-white"
            >
              About Us
            </a>

            <a
              href="#coffee"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="rounded-full px-5 py-2.5 text-xs font-bold text-[#4b2419] transition-colors hover:bg-[#4b2419] hover:text-white"
            >
              Coffee
            </a>

            <a
              href="#reviews"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="rounded-full px-5 py-2.5 text-xs font-bold text-[#4b2419] transition-colors hover:bg-[#4b2419] hover:text-white"
            >
              Reviews
            </a>
          </div>

          {/* Contact */}
          <a
            href="#contact"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="hidden shrink-0 rounded-full bg-[#4b2419] px-6 py-3 text-xs font-bold text-white shadow-lg shadow-[#4b2419]/15 transition-colors hover:bg-[#35170f] lg:block"
          >
            Contact
          </a>

          {/* Mobile Button */}
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#4b2419] text-white lg:hidden"
          >
            <div className="flex w-5 flex-col gap-1.5">
              <span
                className={`h-0.5 w-full bg-white transition-transform duration-300 ${
                  menuOpen ? "translate-y-2 rotate-45" : ""
                }`}
              />

              <span
                className={`h-0.5 w-full bg-white transition-opacity duration-300 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />

              <span
                className={`h-0.5 w-full bg-white transition-transform duration-300 ${
                  menuOpen ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-x-4 top-[82px] z-[90] overflow-hidden rounded-[28px] border border-[#4b2419]/10 bg-[#eee8dc]/95 p-3 shadow-2xl backdrop-blur-xl lg:hidden">
          <div className="flex flex-col">
            <a
              href="#home"
              onClick={closeMenu}
              className="mobile-menu-item rounded-2xl px-5 py-4 text-sm font-bold text-[#4b2419] hover:bg-[#4b2419] hover:text-white"
            >
              Home
            </a>

            <a
              href="#menu"
              onClick={closeMenu}
              className="mobile-menu-item rounded-2xl px-5 py-4 text-sm font-bold text-[#4b2419] hover:bg-[#4b2419] hover:text-white"
            >
              Menu
            </a>

            <a
              href="#about"
              onClick={closeMenu}
              className="mobile-menu-item rounded-2xl px-5 py-4 text-sm font-bold text-[#4b2419] hover:bg-[#4b2419] hover:text-white"
            >
              About Us
            </a>

            <a
              href="#coffee"
              onClick={closeMenu}
              className="mobile-menu-item rounded-2xl px-5 py-4 text-sm font-bold text-[#4b2419] hover:bg-[#4b2419] hover:text-white"
            >
              Coffee
            </a>

            <a
              href="#reviews"
              onClick={closeMenu}
              className="mobile-menu-item rounded-2xl px-5 py-4 text-sm font-bold text-[#4b2419] hover:bg-[#4b2419] hover:text-white"
            >
              Reviews
            </a>

            <a
              href="#contact"
              onClick={closeMenu}
              className="mobile-menu-item mt-1 rounded-2xl bg-[#4b2419] px-5 py-4 text-center text-sm font-bold text-white"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;