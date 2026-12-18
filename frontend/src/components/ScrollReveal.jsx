import React, { useEffect, useRef, useState } from 'react';
import './ScrollReveal.css';

/**
 * Lightweight scroll entrance (CSS + IntersectionObserver).
 * Prefer over FadeContent/GSAP for home section reveals.
 */
export default function ScrollReveal({
  children,
  className = '',
  as: Tag = 'div',
  threshold = 0.2,
  rootMargin = '0px 0px -8% 0px',
  once = true,
  ...rest
}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return (
    <Tag
      ref={ref}
      className={`scroll-reveal${inView ? ' is-in-view' : ''}${className ? ` ${className}` : ''}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
