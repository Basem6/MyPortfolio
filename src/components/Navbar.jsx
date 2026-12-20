import { useState, useEffect, useRef } from 'react'
import { scrollToSection } from '../utils/scrollToSection'
import gsap from 'gsap/all'
import { SplitText } from 'gsap/SplitText'
const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#photoGrid' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [openNav, setOpenNav] = useState(false);
  const mobilenav = useRef(null)
  const upperline= useRef(null);
  const bottomline= useRef(null);
  const [activeSection, setActiveSection] = useState('#home')
  const navRef = useRef(null)

useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      const visibleSection = entries
        .filter((entry) => entry.isIntersecting)
        .sort(
          (a, b) => b.intersectionRatio - a.intersectionRatio
        )[0];

      if (visibleSection) {
        setActiveSection(`#${visibleSection.target.id}`);
      }
    },
    {
      rootMargin: "-45% 0px -45% 0px",
      threshold: [0, 0.25, 0.5, 0.75, 1],
    }
  );

  const observed = new Set();

  const observeSections = () => {
    navLinks.forEach(({ href }) => {
      const section = document.getElementById(href.slice(1));

      if (section && !observed.has(section)) {
        observer.observe(section);
        observed.add(section);
      }
    });
  };

  observeSections();

  const mutationObserver = new MutationObserver(() => {
    observeSections();
  });

  mutationObserver.observe(document.body, {
    childList: true,
    subtree: true,
  });

  return () => {
    mutationObserver.disconnect();
    observer.disconnect();
  };
}, []);


  // FIX: prevent default anchor jump, then delegate to ScrollSmoother
  const handleNavClick = (e, href) => {
    e.preventDefault()
    if(href==="#photoGrid"){
      scrollToSection(href , "60% bottom")
    }else{
      scrollToSection(href , "bottom bottom")
    }
    
  }

  // FIX: close mobile menu AND scroll on the same click
  const handleMobileNavClick = (e, href) => {
    e.preventDefault()
    setOpenNav(false)
    scrollToSection(href, href === '#photoGrid' ? '60% bottom' : 'top 10%')
  }
  useEffect(() => {
    const mobileMenu = mobilenav.current;

    if (!mobileMenu) return;
    const timelineNav = gsap.timeline();
    let splitLinks;

    if (openNav) {
      document.body.classList.add("noscroll");
      splitLinks = SplitText.create(mobileMenu.querySelectorAll(".mobile-link"), {
        type: "lines",
        mask: "lines",
      });

      timelineNav
        .to(mobileMenu, {
          clipPath: "inset(0 0 0% 0)",
          opacity: 1,
          duration: 0.75,
          ease: "power3.inOut",
        })
        .from(
          splitLinks.lines,
          {
            yPercent: 100,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
          },
          "<+0.12"
        )
        .to(
          upperline.current,
          {
            y: 4,
            rotate: 45,
            duration: 0.3,
            ease: "power2.out",
          },
          0
        )
        .to(
          bottomline.current,
          {
            y: -4,
            rotate: -45,
            duration: 0.3,
            ease: "power2.out",
          },
          0
        );
    } else {
      document.body.classList.remove("noscroll");
      timelineNav
        .to(mobileMenu, {
          clipPath: "inset(0 0 100% 0)",
          opacity: 0,
          duration: 0.55,
          ease: "power3.inOut",
        })
        .to(
          [upperline.current, bottomline.current],
          {
            y: 0,
            rotate: 0,
            duration: 0.3,
            ease: "power2.out",
          },
          0
        );
    }

    return () => {
      timelineNav.kill();
      splitLinks?.revert();
      document.body.classList.remove("noscroll");
    };
}, [openNav]);

  return (
    <>
    <nav
      aria-label="Main navigation"
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-9999 transition-all duration-300 p-2.5 bg-transparent max-w-full`}
    >
        <div className="max-w-full px-2 lg:px-10 ">
          <div className="flex items-center justify-between h-10 lg:h-14  max-w-full">
            {/* logo */}
            <div className='w-16 h-16 md:w-24 md:h-24 mr-2 relative top-1'>
              <img src="./logo.svg" alt="Logo" className="w-full h-full object-contain"></img>
            </div>
            {/* Desktop Nav */}
            <div className="hidden md:flex  gap-2">
              {navLinks.map((link) => (
                // FIX: was <NavLink to={`/${link.href}`}> — triggered React Router navigation
                //      instead of ScrollSmoother scroll. Replaced with <a> + onClick.
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3 py-2.5 text-[15px] rounded-lg transition-all duration-300 ${
                    activeSection === link.href
                      ? 'text-white'
                      : 'text-gray-300/80 hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              {/* FIX: was <NavLink to="/#contact"> — same React Router nav issue */}
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=basem556473@gmail.com&su=Hire%20Request&body=Hi%20Basem"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-6 px-6 flex gap-2.5 items-center justify-center text-md  bg-gray-500/20 text-gray-300 border-gray-300/20 border-[1px]  rounded-full  transition-all duration-300"
              >
                {/* FIX: was `class` — invalid in JSX, must be `className` */}
                <div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#e4e5e1"
                    strokeWidth="0.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-sparkles"
                    aria-hidden="true"
                  >
                    <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
                    <path d="M20 2v4" />
                    <path d="M22 4h-4" />
                    <circle cx="4" cy="20" r="2" />
                  </svg>
                </div>
                <span>Hire Me</span>
              </a>
            </div>
            {/* Mobile Toggle */}
            <button
            type="button"
            onClick={() => setOpenNav((isOpen) => !isOpen)}
            className="
                relative
                bottom-1
                flex
                z-50
                items-center
                md:hidden
            "
            aria-label={openNav ? "Close menu" : "Open menu"}
            aria-expanded={openNav}
            aria-controls="mobile-navigation"
            >
            <div className="flex z-50 flex-col items-center justify-center gap-1.5">
                <div ref={upperline} className="h-0.5 w-6 bg-white" />
                <div ref={bottomline} className="h-0.5 w-6 bg-white" />
            </div>
            </button>
          </div>
        </div>
    </nav>
    <div
        ref={mobilenav}
        id="mobile-navigation"
        className="
        fixed
        inset-0
        z-99
        min-h-screen
        w-full
        overflow-hidden
        bg-black/95
        backdrop-blur-xl
        md:hidden
        "
        aria-hidden={!openNav}
        inert={!openNav}
        style={{
        clipPath: "inset(100% 0 0 0)",
        }}
    >
        {/* =================================================
            MOBILE HEADER
        ================================================= */}
        {/* =================================================
            MOBILE LINKS
        ================================================= */}

        <nav
        className="
            absolute
            inset-x-0
            top-1/2
            flex
            -translate-y-3/4
            flex-col
            px-8
        "
        aria-label="Mobile navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleMobileNavClick(e, link.href)}
              aria-label={link.name}
              aria-current={activeSection === link.href ? "page" : undefined}
              tabIndex={openNav ? 0 : -1}
              className={`mobile-link group flex items-center justify-between border-b border-white/15 py-5 text-3xl font-light tracking-wide transition-colors duration-300 hover:text-white sm:text-4xl ${
                activeSection === link.href ? "text-white" : "text-gray-400"
              }`}
            >
              <span className="flex items-center gap-5">
                
                <span className="transition-transform duration-300 group-hover:translate-x-2">
                  {link.name}
                </span>
              </span>
              
            </a>
          ))}
        </nav>
        <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=basem556473@gmail.com&su=Hire%20Request&body=Hi%20Basem"
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={openNav ? 0 : -1}
            className="
            mt-4
            w-[calc(100%-4rem)]
            left-1/2
            absolute
            bottom-10
            flex
            -translate-x-1/2
            items-center
            justify-center
            rounded-full
            border
            border-white/20
            bg-white
            px-7
            py-4
            font-semibold
            text-black
            transition-all
            duration-300
            hover:bg-gray-200
            "
        >
            Hire Me
        </a>
    </div>
    </>
  )
}
