"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import { illustrationDisclosure, type Illustration } from "@/data/illustrations";
import styles from "./service-carousel.module.css";

export type ServiceItem = {
  title: string;
  description: string;
  illustration?: Illustration;
  href: string;
  position?: string;
};

const speed = 60;
const wrap = (position: number, length: number) => ((position % length) + length) % length;

export function ServiceCarousel({ items }: { items: ServiceItem[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const original = useRef<HTMLUListElement>(null);
  const movement = useRef({
    position: 0,
    cycle: 0,
    step: 0,
    hover: false,
    focus: false,
    pauseUntil: 0,
    tween: null as null | { from: number; to: number; start: number },
  });
  const drag = useRef<null | { id: number; x: number; origin: number; moved: boolean }>(null);
  const suppressClickUntil = useRef(0);
  const pausedByUser = useRef(false);
  const reducedMotion = useRef(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  function paint(position: number) {
    const state = movement.current;
    if (!state.cycle || !track.current) return;
    state.position = wrap(position, state.cycle);
    track.current.style.transform = `translate3d(${-state.cycle - state.position}px,0,0)`;
  }

  useLayoutEffect(() => {
    const frame = viewport.current;
    const group = original.current;
    if (!frame || !group) return;
    const state = movement.current;
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      reducedMotion.current = query.matches;
      setReduced(query.matches);
      if (query.matches && state.tween) {
        paint(state.tween.to);
        state.tween = null;
      }
    };
    const measure = () => {
      const next = group.nextElementSibling;
      if (!next) return;
      const cycle = next.getBoundingClientRect().left - group.getBoundingClientRect().left;
      const fraction = state.cycle ? state.position / state.cycle : 0;
      state.cycle = cycle;
      state.step = cycle / items.length;
      state.tween = null;
      paint(fraction * cycle);
    };
    let visible = false;
    let request = 0;
    let last = 0;
    const tick = (time: number) => {
      const dt = last ? Math.min(time - last, 40) : 0;
      last = time;
      if (state.tween) {
        const { from, to, start } = state.tween;
        const progress = Math.min((time - start) / 320, 1);
        paint(from + (to - from) * (1 - (1 - progress) ** 3));
        if (progress === 1) state.tween = null;
      } else if (visible && !document.hidden && !pausedByUser.current && !reducedMotion.current
        && !state.hover && !state.focus && !drag.current && time >= state.pauseUntil) {
        paint(state.position + speed * dt / 1000);
      }
      if (visible || state.tween) request = requestAnimationFrame(tick);
      else { request = 0; last = 0; }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !request) request = requestAnimationFrame(tick);
    });
    const resize = new ResizeObserver(measure);
    syncMotion();
    query.addEventListener("change", syncMotion);
    frame.dataset.ready = "true";
    state.pauseUntil = performance.now() + 600;
    measure();
    resize.observe(frame);
    observer.observe(frame);
    return () => {
      query.removeEventListener("change", syncMotion);
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(request);
      delete frame.dataset.ready;
    };
  }, [items.length]);

  function step(direction: 1 | -1) {
    const state = movement.current;
    if (!state.step) return;
    const from = state.position;
    const unit = from / state.step;
    const index = direction === 1 ? Math.floor(unit + 0.015) + 1 : Math.ceil(unit - 0.015) - 1;
    const to = index * state.step;
    state.pauseUntil = performance.now() + 1100;
    if (reducedMotion.current) paint(to);
    else state.tween = { from, to, start: performance.now() };
  }

  function finishDrag() {
    if (drag.current?.moved) suppressClickUntil.current = performance.now() + 450;
    if (drag.current) movement.current.pauseUntil = performance.now() + 900;
    drag.current = null;
    if (viewport.current) delete viewport.current.dataset.dragging;
  }

  function renderTiles(copy: number) {
    const duplicate = copy !== 0;
    return (
      <ul key={copy} ref={duplicate ? undefined : original} className={styles.sequence}
        aria-hidden={duplicate || undefined} data-copy={duplicate || undefined} role="list">
        {items.map(({ title, description, illustration, href, position }, index) => (
          <li key={title} className={styles.tile}>
            <Link href={href} className={styles.tileLink} data-text-only={!illustration || undefined} tabIndex={duplicate ? -1 : undefined}
              aria-labelledby={`service-${copy}-${index}`}
              aria-describedby={`service-description-${copy}-${index}`}
              onMouseDown={duplicate ? event => event.preventDefault() : undefined}
              onFocus={duplicate ? undefined : event => {
                if (!event.currentTarget.matches(":focus-visible")) return;
                const state = movement.current;
                state.focus = true;
                state.tween = null;
                const tile = event.currentTarget.getBoundingClientRect();
                const frame = viewport.current?.getBoundingClientRect();
                if (frame && (tile.left < frame.left - 1 || tile.right > frame.right + 1)) {
                  paint(index * state.step);
                }
              }}>
              {illustration && (
                <Image src={illustration.src} alt={illustration.alt} fill draggable={false}
                  sizes="(max-width: 620px) 83vw, (max-width: 1020px) 45vw, 390px"
                  loading="eager"
                  style={{ objectPosition: position }} />
              )}
              <div className={styles.tileContent}>
                <div>
                  <h3 id={`service-${copy}-${index}`}>{title}</h3>
                  <p className={illustration ? "sr-only" : styles.tileDescription}
                    id={`service-description-${copy}-${index}`}>{description}</p>
                </div>
                <ArrowRight size={20} aria-hidden="true" className={styles.tileArrow} />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <section id="consultancy" className={styles.services} aria-labelledby="services-heading">
      <h2 className="sr-only" id="services-heading">How we can help</h2>
      <div ref={viewport} className={styles.viewport} id="service-track" tabIndex={0}
        role="group" aria-label="Services carousel"
        onPointerEnter={event => { if (event.pointerType === "mouse") movement.current.hover = true; }}
        onPointerLeave={event => {
          movement.current.hover = false;
          if (!drag.current?.moved && event.pointerType === "mouse") finishDrag();
        }}
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0) return;
          movement.current.tween = null;
          drag.current = { id: event.pointerId, x: event.clientX, origin: movement.current.position, moved: false };
        }}
        onPointerMove={event => {
          const point = drag.current;
          if (!point || point.id !== event.pointerId) return;
          const delta = event.clientX - point.x;
          if (!point.moved && Math.abs(delta) < 7) return;
          if (!point.moved) {
            point.moved = true;
            event.currentTarget.setPointerCapture(event.pointerId);
            event.currentTarget.dataset.dragging = "true";
          }
          paint(point.origin - delta);
        }}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onLostPointerCapture={event => { if (event.target === event.currentTarget) finishDrag(); }}
        onDragStart={event => event.preventDefault()}
        onClickCapture={event => {
          if (performance.now() >= suppressClickUntil.current) return;
          event.preventDefault();
          event.stopPropagation();
        }}
        onFocus={event => { if (event.target === event.currentTarget && event.currentTarget.matches(":focus-visible")) movement.current.focus = true; }}
        onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) movement.current.focus = false; }}
        onKeyDown={event => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          step(event.key === "ArrowRight" ? 1 : -1);
        }}>
        <div ref={track} className={styles.track}>{[-1, 0, 1].map(renderTiles)}</div>
      </div>
      <div className={styles.toolbar}>
        <p>{illustrationDisclosure}</p>
        <div className={styles.controls} aria-label="Service carousel controls" role="group">
          <button type="button" aria-label="Previous service" aria-controls="service-track" onClick={() => step(-1)}><ChevronLeft size={19} aria-hidden="true" /></button>
          {!reduced && (
            <button type="button" aria-label={paused ? "Play carousel" : "Pause carousel"} aria-controls="service-track"
              onClick={() => {
                pausedByUser.current = !pausedByUser.current;
                setPaused(pausedByUser.current);
              }}>
              {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
            </button>
          )}
          <button type="button" aria-label="Next service" aria-controls="service-track" onClick={() => step(1)}><ChevronRight size={19} aria-hidden="true" /></button>
        </div>
      </div>
    </section>
  );
}
