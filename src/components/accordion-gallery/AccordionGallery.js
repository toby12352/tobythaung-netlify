'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { gsap } from 'gsap';

import './AccordionGallery.css';

const DEFAULT_ITEMS = [
  { image: 'https://picsum.photos/id/1015/900/1200', label: 'Canyon', link: '#' },
  { image: 'https://picsum.photos/id/1018/900/1200', label: 'Ridgeline', link: '#' },
  { image: 'https://picsum.photos/id/1039/900/1200', label: 'Falls', link: '#' },
  { image: 'https://picsum.photos/id/1043/900/1200', label: 'Harbour', link: '#' },
  { image: 'https://picsum.photos/id/1044/900/1200', label: 'Skyline', link: '#' }
];

const COMPACT_QUERY = '(max-width: 520px)';
const COMPACT_EXPAND = 0.72;
const SWIPE_THRESHOLD = 40;

const AccordionGallery = ({
  items = DEFAULT_ITEMS,
  defaultIndex = 2,
  accentColor = '#ffffff',
  overlayColor = '#060010',
  textColor = '#ffffff',
  height = 460,
  gap = 10,
  radius = 16,
  expandRatio = 0.52,
  orientation = 'horizontal',
  duration = 0.6,
  ease = 'power3.out',
  parallax = 0.5,
  tilt = 8,
  stagger = 0.06,
  trigger = 'hover',
  showLabels = true,
  grayscale = true,
  aspectRatio,
  className = ''
}) => {
  const rootRef = useRef(null);
  const panelRefs = useRef([]);
  const mediaRefs = useRef([]);
  const barRefs = useRef([]);
  const textRefs = useRef([]);
  const tlRef = useRef(null);
  const firstRunRef = useRef(true);
  const mediaSizeRef = useRef(320);
  const pointerRef = useRef(null);
  const skipClickRef = useRef(false);

  const vertical = orientation === 'vertical';
  const count = items.length;
  const [active, setActive] = useState(Math.min(Math.max(defaultIndex, 0), count - 1));
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia(COMPACT_QUERY).matches
      : false
  );

  const compact = isCompact && !vertical && aspectRatio > 0;
  const effectiveExpand = compact ? COMPACT_EXPAND : expandRatio;
  const effectiveTilt = compact ? 0 : tilt;

  const prefersReduced =
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia(COMPACT_QUERY);
    const sync = () => setIsCompact(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const applyLayout = useCallback(
    animate => {
      const panels = panelRefs.current;
      if (!panels.length) return;

      const r = Math.min(Math.max(effectiveExpand, 0.2), 0.9);
      const grow = count > 1 ? (r * (count - 1)) / (1 - r) : 1;
      const mediaSize = mediaSizeRef.current;

      tlRef.current?.kill();
      const dur = animate && !prefersReduced ? duration : 0;
      const tl = gsap.timeline();

      panels.forEach((panel, i) => {
        if (!panel) return;
        const isActive = i === active;
        const media = mediaRefs.current[i];
        const bar = barRefs.current[i];
        const text = textRefs.current[i];

        const rot = isActive ? 0 : i < active ? effectiveTilt : -effectiveTilt;
        const rotProp = vertical ? { rotateX: -rot } : { rotateY: rot };

        tl.to(
          panel,
          {
            flexGrow: isActive ? grow : 1,
            '--ag-dim': isActive ? 0 : 0.35,
            ...rotProp,
            duration: dur,
            ease
          },
          0
        );

        if (media) {
          const drift = Math.max(-1.5, Math.min(1.5, active - i));
          const shift = drift * parallax * mediaSize * 0.06;
          const gray = grayscale ? (isActive ? 0 : 1) : 0;
          tl.to(
            media,
            {
              xPercent: -50,
              yPercent: -50,
              x: vertical ? 0 : isActive ? 0 : shift,
              y: vertical ? (isActive ? 0 : shift) : 0,
              '--ag-gray': gray,
              duration: dur,
              ease
            },
            0
          );
        }

        if (showLabels && bar && text) {
          if (isActive) {
            tl.to([bar, text], { opacity: 1, x: 0, duration: dur, ease, stagger: prefersReduced ? 0 : stagger }, 0);
          } else {
            tl.to([bar, text], { opacity: 0, x: -14, duration: dur * 0.6, ease }, 0);
          }
        }
      });

      tlRef.current = tl;
    },
    [
      active,
      count,
      effectiveExpand,
      duration,
      ease,
      vertical,
      effectiveTilt,
      parallax,
      grayscale,
      showLabels,
      stagger,
      prefersReduced
    ]
  );

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      const r = Math.min(Math.max(effectiveExpand, 0.2), 0.9);
      const useAspect = !vertical && aspectRatio > 0;

      if (useAspect) {
        const usable = Math.max(rect.width - gap * (count - 1), 120);
        const expandedWidth = usable * r;
        const rowHeight = expandedWidth * aspectRatio;
        el.style.height = `${Math.round(rowHeight)}px`;
        const size = Math.max(140, expandedWidth);
        mediaSizeRef.current = size;
        el.style.setProperty('--ag-media-size', `${size}px`);
      } else {
        const total = vertical ? rect.height : rect.width;
        const usable = Math.max(total - gap * (count - 1), 120);
        const size = Math.max(140, usable * r * 1.22);
        mediaSizeRef.current = size;
        el.style.setProperty('--ag-media-size', `${size}px`);
      }

      applyLayout(!firstRunRef.current);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [applyLayout, gap, count, effectiveExpand, vertical, aspectRatio]);

  useEffect(() => {
    applyLayout(!firstRunRef.current);
    firstRunRef.current = false;
  }, [applyLayout]);

  useEffect(
    () => () => {
      tlRef.current?.kill();
    },
    []
  );

  const handleEnter = i => {
    if (compact) return;
    if (trigger === 'hover') setActive(i);
  };

  const handleClick = (i, e) => {
    if (skipClickRef.current) {
      skipClickRef.current = false;
      e.preventDefault();
      return;
    }
    if (i !== active) {
      e.preventDefault();
      setActive(i);
    }
  };

  const handleKeyDown = (i, e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i + 1) % count);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i - 1 + count) % count);
    }
  };

  const handlePointerDown = e => {
    if (!compact || e.button !== 0) return;
    pointerRef.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
  };

  const handlePointerUp = e => {
    const start = pointerRef.current;
    pointerRef.current = null;
    if (!compact || !start || start.id !== e.pointerId) return;

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) <= Math.abs(dy)) return;

    skipClickRef.current = true;
    if (dx < 0) {
      setActive(prev => Math.min(prev + 1, count - 1));
    } else {
      setActive(prev => Math.max(prev - 1, 0));
    }
  };

  const handlePointerCancel = () => {
    pointerRef.current = null;
  };

  return (
    <div className={`accordion-gallery-wrap${compact ? ' accordion-gallery-wrap--compact' : ''}`}>
      <div
        ref={rootRef}
        className={`accordion-gallery${vertical ? ' accordion-gallery--vertical' : ''}${
          compact ? ' accordion-gallery--compact' : ''
        }${className ? ` ${className}` : ''}`}
        style={{
          '--ag-accent': accentColor,
          '--ag-overlay': overlayColor,
          '--ag-text': textColor,
          '--ag-gap': `${gap}px`,
          '--ag-radius': `${radius}px`,
          height:
            aspectRatio && !vertical
              ? undefined
              : vertical
                ? `${Math.round(height * 1.6)}px`
                : `${height}px`
        }}
        role="list"
        aria-label="Image accordion gallery"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
      >
        {items.map((item, i) => {
          const isActive = i === active;
          const Tag = item.link ? 'a' : 'div';
          return (
            <Tag
              key={i}
              ref={el => (panelRefs.current[i] = el)}
              className={`ag-panel${isActive ? ' ag-panel--active' : ''}`}
              style={{ borderRadius: `${radius}px` }}
              href={item.link || undefined}
              onClick={e => handleClick(i, e)}
              onMouseEnter={() => handleEnter(i)}
              onFocus={() => setActive(i)}
              onKeyDown={e => handleKeyDown(i, e)}
              role="listitem"
              tabIndex={0}
              aria-current={isActive ? 'true' : undefined}
              aria-label={item.label}
            >
              <span className="ag-panel__frame">
                <span className="ag-panel__media" ref={el => (mediaRefs.current[i] = el)}>
                  <img src={item.image} alt={item.alt || item.label || ''} draggable="false" />
                </span>
                <span className="ag-panel__overlay" aria-hidden="true" />
              </span>
              {showLabels && (
                <span className="ag-panel__label" aria-hidden="true">
                  <span className="ag-panel__bar" ref={el => (barRefs.current[i] = el)} />
                  <span className="ag-panel__text" ref={el => (textRefs.current[i] = el)}>
                    {item.label}
                  </span>
                </span>
              )}
            </Tag>
          );
        })}
      </div>
      {compact && (
        <div className="ag-dots" role="tablist" aria-label="Gallery screens">
          {items.map((item, i) => (
            <button
              key={i}
              type="button"
              className={`ag-dots__dot${i === active ? ' ag-dots__dot--active' : ''}`}
              role="tab"
              aria-selected={i === active}
              aria-label={item.label || `Screen ${i + 1}`}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AccordionGallery;
