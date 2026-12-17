import React, { useEffect, useState } from 'react';
import Preloader from './components/Preloader';
import Header from './components/Header';
import PullCord from './components/PullCord';
import HeroSection from './components/HeroSection';
import DoorsSection from './components/DoorsSection';
import StorySection from './components/StorySection';
import Footer from './components/Footer';
import AbilityCardModal from './components/AbilityCardModal';
import HireMeModal from './components/HireMeModal';
import RolePage from './components/RolePage';
import GraphicDesignerPage from './components/GraphicDesignerPage';
import { ROLE_PAGES } from './data/siteData';
import { initSmoothScroll } from './utils/smoothScroll';

function getRoleFromPath(pathname) {
  const clean = pathname.replace(/^\/+|\/+$/g, '');
  return ROLE_PAGES[clean] ? clean : null;
}

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [activeDoorIdx, setActiveDoorIdx] = useState(0);
  const [currentRole, setCurrentRole] = useState(() =>
    getRoleFromPath(window.location.pathname)
  );
  const [enteringDoorId, setEnteringDoorId] = useState(null);
  const [portal, setPortal] = useState(null);
  const [abilityOpen, setAbilityOpen] = useState(false);
  const [hireOpen, setHireOpen] = useState(false);
  const [hireService, setHireService] = useState('');

  useEffect(() => {
    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
    }
    return initSmoothScroll();
  }, []);

  useEffect(() => {
    const onPop = () => {
      setCurrentRole(getRoleFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    if (currentRole) {
      setActiveSection(currentRole);
      return;
    }

    const sections = [
      { id: 'home', el: document.getElementById('home') },
      { id: 'work', el: document.getElementById('work') },
      { id: 'about', el: document.getElementById('about') },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px' }
    );

    sections.forEach((s) => {
      if (s.el) observer.observe(s.el);
    });

    return () => observer.disconnect();
  }, [currentRole]);

  const toggleTheme = () => {
    const apply = () => {
      setIsDark((prev) => {
        const next = !prev;
        if (next) {
          document.documentElement.setAttribute('data-mode', 'dark');
        } else {
          document.documentElement.removeAttribute('data-mode');
        }
        return next;
      });
    };

    if (typeof document.startViewTransition === 'function') {
      document.startViewTransition(apply);
    } else {
      apply();
    }
  };

  const handleEnterDoor = (door, rect) => {
    const gsap = window.gsap;
    setEnteringDoorId(door.id);
    setPortal({
      rect: {
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
      },
    });

    if (gsap) {
      requestAnimationFrame(() => {
        const stageEl = document.querySelector('.doors-stage');
        const leafEl = document.querySelector('.door-unit.is-entering .door-leaf');
        const portalEl = document.querySelector('.door-portal');

        const tl = gsap.timeline();
        if (leafEl) {
          tl.to(leafEl, { rotateY: -88, duration: 0.42, ease: 'power3.out' }, 0);
        }
        if (stageEl) {
          tl.to(stageEl, { scale: 3.6, duration: 0.68, ease: 'expo.inOut' }, 0.05);
        }
        if (portalEl) {
          tl.fromTo(
            portalEl,
            { opacity: 0, scale: 0.94 },
            {
              opacity: 1,
              scale: 1,
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              borderRadius: 0,
              duration: 0.62,
              ease: 'expo.inOut',
            },
            0.08
          );
        }

        tl.add(() => {
          window.history.pushState({ role: door.id }, '', door.href);
          setCurrentRole(door.id);
          setEnteringDoorId(null);
          if (stageEl) gsap.set(stageEl, { clearProps: 'transform' });
        });

        if (portalEl) {
          tl.to(portalEl, {
            opacity: 0,
            duration: 0.3,
            ease: 'power2.out',
            onComplete: () => setPortal(null),
          });
        } else {
          setPortal(null);
        }
      });
      return;
    }

    // Fallback without GSAP
    setTimeout(() => {
      window.history.pushState({ role: door.id }, '', door.href);
      setCurrentRole(door.id);
      setEnteringDoorId(null);
      setPortal(null);
    }, 620);
  };

  const handleBackToDoors = () => {
    const gsap = window.gsap;
    const roleEl = document.querySelector('.role-page');

    const finishBack = () => {
      window.history.pushState({}, '', '/');
      setCurrentRole(null);
      requestAnimationFrame(() => {
        const workEl = document.getElementById('work');
        if (workEl) workEl.scrollIntoView({ behavior: 'instant' });
        const stageEl = document.querySelector('.doors-stage');
        if (gsap && stageEl) {
          gsap.fromTo(
            stageEl,
            { scale: 2.1, opacity: 0.5 },
            { scale: 1, opacity: 1, duration: 0.68, ease: 'expo.out', clearProps: 'transform' }
          );
        }
      });
    };

    if (gsap && roleEl) {
      gsap.to(roleEl, {
        scale: 0.94,
        opacity: 0,
        duration: 0.3,
        ease: 'power2.in',
        onComplete: finishBack,
      });
    } else {
      finishBack();
    }
  };

  const handleNavigate = (item) => {
    if (typeof item.doorIndex === 'number' && ROLE_PAGES[item.id]) {
      window.history.pushState({ role: item.id }, '', `/${item.id}/`);
      setActiveDoorIdx(item.doorIndex);
      setCurrentRole(item.id);
      return;
    }

    if (currentRole) {
      window.history.pushState({}, '', '/');
      setCurrentRole(null);
      setTimeout(() => {
        const el = document.querySelector(item.target);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }

    const el = document.querySelector(item.target);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSeeWork = () => {
    if (currentRole) {
      handleBackToDoors();
      return;
    }
    const el = document.getElementById('work');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenHire = (serviceName = '') => {
    setHireService(serviceName);
    setHireOpen(true);
  };

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Preloader />

      <PullCord isDark={isDark} onToggle={toggleTheme} />

      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenContact={() => handleOpenHire('')}
      />

      {portal && (
        <div
          className="door-portal"
          style={{
            top: portal.rect.top,
            left: portal.rect.left,
            width: portal.rect.width,
            height: portal.rect.height,
            borderRadius: '999px 999px 0 0',
          }}
          aria-hidden="true"
        />
      )}

      <main id="main">
        {currentRole === 'graphic-designer' ? (
          <GraphicDesignerPage onBackToDoors={handleBackToDoors} />
        ) : currentRole ? (
          <RolePage roleId={currentRole} onBackToDoors={handleBackToDoors} />
        ) : (
          <>
            <HeroSection
              onOpenHire={() => handleOpenHire('')}
              onSeeWork={handleSeeWork}
              onOpenAbility={() => setAbilityOpen(true)}
            />

            <DoorsSection
              activeDoorIdx={activeDoorIdx}
              setActiveDoorIdx={setActiveDoorIdx}
              enteringDoorId={enteringDoorId}
              onEnterDoor={handleEnterDoor}
            />

            <StorySection />
          </>
        )}
      </main>

      <Footer
        onOpenHire={(service) => handleOpenHire(service)}
        onSeeWork={handleSeeWork}
      />

      <AbilityCardModal
        isOpen={abilityOpen}
        onClose={() => setAbilityOpen(false)}
      />

      <HireMeModal
        isOpen={hireOpen}
        initialService={hireService}
        onClose={() => setHireOpen(false)}
      />
    </>
  );
}
