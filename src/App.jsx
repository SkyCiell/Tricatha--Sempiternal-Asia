import React, { useState, useEffect, Suspense, lazy } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import Lenis from "lenis";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WorkTogetherModal from "./components/WorkTogetherModal";
import SplashScreen from "./components/SplashScreen";

// Eagerly loaded landing page for instant initial paint; secondary routes are code-split
import HomePage from "./pages/HomePage";
const AboutPage = lazy(() => import("./pages/AboutPage"));
const BrandsPage = lazy(() => import("./pages/BrandsPage"));
const EventManagementPage = lazy(() => import("./pages/EventManagementPage"));
const PortfolioPage = lazy(() => import("./pages/PortfolioPage"));
const EventsPage = lazy(() => import("./pages/EventsPage"));
const EventDetailPage = lazy(() => import("./pages/EventDetailPage"));
const CareersPage = lazy(() => import("./pages/CareersPage"));
const InternshipPage = lazy(() => import("./pages/InternshipPage"));
const FAQPage = lazy(() => import("./pages/FAQPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const NewsPage = lazy(() => import("./pages/NewsPage"));
const ActivitiesPage = lazy(() => import("./pages/ActivitiesPage"));
const TechnologyPage = lazy(() => import("./pages/TechnologyPage"));
const GwiPage = lazy(() => import("./pages/GwiPage"));
const GovAdvPage = lazy(() => import("./pages/GovAdvPage"));
const EnchantePage = lazy(() => import("./pages/EnchantePage"));
const DnaStudioPage = lazy(() => import("./pages/DnaStudioPage"));

function RouteFallback() {
  return (
    <div className="min-h-[60vh] bg-[#FAF9F6] flex items-center justify-center">
      <div
        className="w-6 h-6 rounded-full border-2 border-[#071731]/20 border-t-[#C8102E] animate-spin"
        aria-label="Loading page"
      />
    </div>
  );
}

const VALID_ROUTES = [
  "/",
  "/home",
  "/about",
  "/business-group",
  "/business-group/tsa-tech",
  "/business-group/goadv",
  "/business-group/gwi",
  "/business-group/govadv",
  "/business-group/enchante",
  "/business-group/dna-studio",
  "/brands",
  "/technology",
  "/tsa-tech",
  "/goadv",
  "/it-technology",
  "/enchante",
  "/enchante-protocol",
  "/govadv",
  "/govard",
  "/government-advisory",
  "/gwi",
  "/dna-studio",
  "/services",
  "/event-management",
  "/portfolio",
  "/event",
  "/events",
  "/activities",
  "/articles",
  "/news",
  "/careers",
  "/internship",
  "/faq",
  "/contact"
];

function isRouteValid(path) {
  if (!path) return false;
  const base = path.split("#")[0].toLowerCase().replace(/\/+$/, "") || "/";
  if (base.startsWith("/events/") && base.length > 8) {
    return true;
  }
  return VALID_ROUTES.includes(base);
}

// Helper to sanitize incoming pathname or hash
function getInitialRoute() {
  const pathname = window.location.pathname.toLowerCase().replace(/\/+$/, "") || "/";
  const hash = window.location.hash.toLowerCase().replace("#", "").replace(/\/+$/, "");

  if (isRouteValid(pathname)) {
    return pathname;
  }
  if (hash && isRouteValid(`/${hash}`)) {
    return `/${hash}`;
  }
  // Default to root home page
  return "/";
}


export default function App() {
  const [currentPath, setCurrentPath] = useState(getInitialRoute);
  const [isWorkModalOpen, setIsWorkModalOpen] = useState(false);
  const [showSplash, setShowSplash] = useState(true);

  // Manage body scroll and Lenis while splash screen curtain is active
  useEffect(() => {
    if (showSplash) {
      document.body.style.overflow = "hidden";
      if (window.__lenis) {
        window.__lenis.stop();
        window.__lenis.scrollTo(0, { immediate: true });
      }
      window.scrollTo(0, 0);
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [showSplash]);

  // Initialize Lenis smooth scroll and route synchronization on mount
  useEffect(() => {
    // Disable browser automatic scroll restoration and force top scroll
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);

    const handleBeforeUnload = () => {
      window.scrollTo(0, 0);
    };
    window.addEventListener("beforeunload", handleBeforeUnload);

    const initialRoute = getInitialRoute();
    if (window.location.pathname !== initialRoute) {
      window.history.replaceState(null, "", initialRoute);
    }
    setCurrentPath(initialRoute);

    // Initialize Lenis smooth momentum scrolling only on desktop (never hijack mobile native touch)
    const isMobileDevice =
      typeof window !== "undefined" &&
      (window.matchMedia("(max-width: 1024px)").matches ||
        (window.matchMedia("(pointer: coarse)").matches && !window.matchMedia("(hover: hover)").matches));

    let lenis = null;
    let animationFrameId = null;

    if (!isMobileDevice) {
      lenis = new Lenis({
        duration: 0.9,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 1.0,
        syncTouch: false,
      });

      lenis.scrollTo(0, { immediate: true });

      function raf(time) {
        if (lenis) {
          lenis.raf(time);
          animationFrameId = requestAnimationFrame(raf);
        }
      }
      animationFrameId = requestAnimationFrame(raf);
      window.__lenis = lenis;
    } else {
      window.__lenis = null;
    }

    window.scrollTo(0, 0);

    // Support Browser Back and Forward buttons (Popstate)
    const handlePopState = () => {
      const activePath = getInitialRoute();
      setCurrentPath(activePath);
      if (window.__lenis) {
        window.__lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (lenis) lenis.destroy();
      window.__lenis = null;
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  // Route navigation handler - switches page and updates URL without section scrolling
  const navigateTo = (path) => {
    if (!path) return;
    const [pathPart, hashPart] = path.split("#");
    const normalizedPath = (pathPart || "").toLowerCase().replace(/\/+$/, "") || "/";
    const targetRoute = isRouteValid(normalizedPath) ? normalizedPath : "/events";
    const fullTarget = hashPart ? `${targetRoute}#${hashPart}` : targetRoute;

    const targetHash = hashPart ? `#${hashPart}` : "";
    if (window.location.pathname !== targetRoute || window.location.hash !== targetHash) {
      window.history.pushState(null, "", fullTarget);
    }
    setCurrentPath(targetRoute);

    if (hashPart) {
      setTimeout(() => {
        window.dispatchEvent(new HashChangeEvent("hashchange"));
        const el = document.getElementById(hashPart);
        if (el) {
          if (window.__lenis) {
            window.__lenis.scrollTo(el, { offset: -80, duration: 1.0 });
          } else {
            el.scrollIntoView({ behavior: "smooth" });
          }
        }
      }, 120);
    } else {
      if (window.location.hash) {
        window.history.replaceState(null, "", targetRoute);
      }
      window.scrollTo(0, 0);
      if (window.__lenis) {
        window.__lenis.scrollTo(0, { immediate: true });
      }
      setTimeout(() => {
        window.scrollTo(0, 0);
        if (window.__lenis) {
          window.__lenis.scrollTo(0, { immediate: true });
        }
      }, 50);
    }
  };

  // Render dedicated page component based on route
  const renderCurrentPage = () => {
    // Dynamic event detail route matching /events/:slug
    if (currentPath.startsWith("/events/") && currentPath.length > 8) {
      const slug = currentPath.substring(8);
      return <EventDetailPage key={slug} slug={slug} navigateTo={navigateTo} />;
    }

    switch (currentPath) {
      case "/":
      case "/home":
        return (
          <HomePage
            key="home"
            navigateTo={navigateTo}
            onOpenWorkModal={() => setIsWorkModalOpen(true)}
          />
        );
      case "/about":
        return <AboutPage key="about" navigateTo={navigateTo} />;
      case "/business-group":
      case "/brands":
        return <BrandsPage key="business-group" navigateTo={navigateTo} />;
      case "/business-group/enchante":
      case "/enchante":
      case "/enchante-protocol":
        return <EnchantePage key="business-group-enchante" navigateTo={navigateTo} />;
      case "/business-group/tsa-tech":
      case "/business-group/goadv":
      case "/technology":
      case "/tsa-tech":
      case "/goadv":
      case "/it-technology":
        return <TechnologyPage key="business-group-tech" navigateTo={navigateTo} />;
      case "/business-group/govadv":
      case "/govadv":
      case "/govard":
      case "/government-advisory":
        return <GovAdvPage key="business-group-govadv" navigateTo={navigateTo} />;
      case "/business-group/gwi":
      case "/gwi":
        return <GwiPage key="business-group-gwi" navigateTo={navigateTo} />;
      case "/business-group/dna-studio":
      case "/dna-studio":
        return <DnaStudioPage key="business-group-dna-studio" navigateTo={navigateTo} />;
      case "/services":
      case "/event-management":
        return <EventManagementPage key="services" navigateTo={navigateTo} />;
      case "/portfolio":
        return <PortfolioPage key="portfolio" navigateTo={navigateTo} />;
      case "/articles":
      case "/news":
        return <NewsPage key="news" navigateTo={navigateTo} />;
      case "/careers":
        return <CareersPage key="careers" navigateTo={navigateTo} />;
      case "/internship":
        return <InternshipPage key="internship" navigateTo={navigateTo} />;
      case "/contact":
        return <ContactPage key="contact" navigateTo={navigateTo} />;
      case "/faq":
        return <FAQPage key="faq" navigateTo={navigateTo} />;
      case "/activities":
        return <ActivitiesPage key="activities" navigateTo={navigateTo} />;
      case "/event":
      case "/events":
        return <EventsPage key="events" navigateTo={navigateTo} />;
      default:
        return (
          <HomePage
            key="home"
            navigateTo={navigateTo}
            onOpenWorkModal={() => setIsWorkModalOpen(true)}
          />
        );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-[#FAF9F6] text-[#071731] min-h-screen flex flex-col selection:bg-[#C8102E] selection:text-white relative">
        {/* Fullscreen Overlay Curtain Splash Screen */}
        <AnimatePresence
          onExitComplete={() => {
            document.body.style.overflow = "";
            if (window.__lenis) {
              window.__lenis.scrollTo(0, { immediate: true });
              window.__lenis.start();
            }
            window.scrollTo(0, 0);
          }}
        >
          {showSplash && (
            <SplashScreen onFinish={() => setShowSplash(false)} />
          )}
        </AnimatePresence>

        {/* 1. Universal Consistent Navbar across all pages */}
        <Navbar
          currentPath={currentPath}
          navigateTo={navigateTo}
          onOpenWorkModal={() => setIsWorkModalOpen(true)}
        />

        {/* 2. Route-Based Page Container with Smooth Fade Transitions */}
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPath}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              <Suspense fallback={<RouteFallback />}>
                {renderCurrentPage()}
              </Suspense>
            </motion.div>
          </AnimatePresence>
        </main>

        {/* 3. Universal Consistent Footer across all pages */}
        <Footer navigateTo={navigateTo} />

        {/* 4. Consultation & Mandate Inquiry Modal */}
        <WorkTogetherModal
          isOpen={isWorkModalOpen}
          onClose={() => setIsWorkModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
