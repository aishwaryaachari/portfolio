import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap-trial/ScrollSmoother";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
export let smoother: ScrollSmoother;

const Navbar = () => {
  useEffect(() => {
    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.7,
      speed: 1.7,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
    });

    smoother.scrollTop(0);
    smoother.paused(false);

    const links = document.querySelectorAll<HTMLAnchorElement>(".header nav a");
    const onLinkClick = (e: Event) => {
      if (window.innerWidth > 1024) {
        e.preventDefault();
        const elem = e.currentTarget as HTMLAnchorElement;
        const section = elem.getAttribute("data-href");
        if (section) {
          smoother.scrollTo(section, true, "top top");
        }
      }
    };
    const onResize = () => {
      ScrollSmoother.refresh(true);
    };

    links.forEach((element) => {
      element.addEventListener("click", onLinkClick);
    });
    window.addEventListener("resize", onResize);

    return () => {
      links.forEach((element) => {
        element.removeEventListener("click", onLinkClick);
      });
      window.removeEventListener("resize", onResize);
      smoother?.kill();
    };
  }, []);

  return (
    <>
      <header className="header">
        <a className="logo" href="/#" data-cursor="disable">
          aishwarya.dev
        </a>
        <span className="mail" data-cursor="disable">
          aishwaryanatrajan579@gmail.com
        </span>
        <nav aria-label="Primary">
          <a data-href="#about" href="#about">
            ABOUT
          </a>
          <a data-href="#skills" href="#skills">
            SKILLS
          </a>
          <a data-href="#work" href="#work">
            WORK
          </a>
          <a data-href="#contact" href="#contact">
            CONTACT
          </a>
        </nav>
      </header>
      <div className="nav-fade" aria-hidden="true"></div>
    </>
  );
};

export default Navbar;
