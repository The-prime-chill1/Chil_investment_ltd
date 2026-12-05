import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { RiArrowDownLine, RiArrowRightUpLine } from 'react-icons/ri';
import { chapters } from '../../data/site.js';
import { Action, ConceptImage, Kicker } from '../site/UI.jsx';

gsap.registerPlugin(ScrollTrigger);
const World = lazy(() => import('./World.jsx'));

class SceneBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() { return { failed: true }; }

  componentDidCatch() { this.props.onUnavailable(); }

  render() { return this.state.failed ? null : this.props.children; }
}

function devicePreferences() {
  return {
    lite: window.matchMedia('(max-width: 800px), (pointer: coarse)').matches,
    reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  };
}

function hasWebGL() {
  try {
    const context = document.createElement('canvas').getContext('webgl2');
    context?.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(context);
  } catch {
    return false;
  }
}

export default function Story() {
  const story = useRef(null);
  const bar = useRef(null);
  const progress = useRef(0);
  const [device, setDevice] = useState(devicePreferences);
  const [failed, setFailed] = useState(() => !device.reduced && !hasWebGL());
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);
  const [manualStills, setManualStills] = useState(false);
  const [chapter, setChapter] = useState(0);
  const [room, setRoom] = useState(0);
  const fallback = device.reduced || failed || manualStills;

  const onUnavailable = useCallback(() => setFailed(true), []);
  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    const queries = ['(max-width: 800px), (pointer: coarse)', '(prefers-reduced-motion: reduce)'].map(query => window.matchMedia(query));
    const sync = () => setDevice(devicePreferences());
    queries.forEach(query => query.addEventListener('change', sync));
    return () => queries.forEach(query => query.removeEventListener('change', sync));
  }, []);

  useEffect(() => {
    if (fallback || ready) return undefined;
    const timeout = window.setTimeout(onUnavailable, 10000);
    return () => window.clearTimeout(timeout);
  }, [fallback, ready, onUnavailable]);

  useEffect(() => {
    const element = story.current;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (fallback) return undefined;
    const lenis = device.lite ? null : new Lenis({ lerp: 0.12, anchors: true });
    const updateLenis = (time) => lenis?.raf(time * 1000);
    lenis?.on('scroll', ScrollTrigger.update);
    if (lenis) gsap.ticker.add(updateLenis);
    const finalChapter = story.current.querySelector('.story-chapter--5');
    const timeline = gsap.to(progress, { current: chapters.length - 1, ease: 'none', scrollTrigger: {
      trigger: story.current, start: 'top top', end: () => `+=${finalChapter.offsetTop}`, scrub: 0.45,
      onUpdate: (event) => {
        setChapter(Math.min(chapters.length - 1, Math.floor(event.progress * (chapters.length - 1) + 0.42)));
        bar.current?.style.setProperty('--progress', event.progress);
      },
    } });
    return () => {
      timeline.scrollTrigger?.kill();
      timeline.kill();
      if (lenis) gsap.ticker.remove(updateLenis);
      lenis?.destroy();
    };
  }, [fallback, device.lite]);

  return <section ref={story} className={`story${fallback ? ' story--stills' : ''}`} aria-label="From land to possibility: the CHIL design story">
    {!fallback && <div className="story__stage" aria-hidden="true">
      <div className={`story__canvas${ready ? ' is-ready' : ''}`}>
        <SceneBoundary onUnavailable={onUnavailable}><Suspense fallback={null}><World progress={progress} lite={device.lite} running={visible} onReady={onReady} onUnavailable={onUnavailable} /></Suspense></SceneBoundary>
      </div>
      <div className="story__scrim" />
      <div className="story__hud" ref={bar}><span>{String(chapter + 1).padStart(2, '0')} / 06</span><i /><small>Interactive architectural concept</small></div>
    </div>}
    <div className="story__chapters">
      {chapters.map((entry, index) => <article key={entry.label} id={`chapter-${index + 1}`} className={`story-chapter story-chapter--${index}`}>
        {fallback && <div className="story__still"><ConceptImage image={entry.rooms?.[room][1] ?? entry.image} eager={index === 0} /><div className="story__scrim" /></div>}
        <div className="shell story-chapter__layout">
          <div className="story-chapter__copy">
            <Kicker>{index === 0 ? 'Real estate & property investment' : `0${index + 1} / ${entry.label}`}</Kicker>
            {index === 0 ? <h1>Building value.<br /><em>Creating futures.</em></h1> : <h2>{entry.title}</h2>}
            <p>{index === 0 ? 'Discover exceptional real estate opportunities and investments built around your future.' : entry.body}</p>
            {index === 0 ? <div className="actions"><Action to="/properties" variant="light">Explore Our Properties</Action><Action to="/about" variant="outline">Discover Our Story</Action></div> : entry.links && <div className="actions">{entry.links.map(({ to, label }, linkIndex) => <Action key={to} to={to} variant={linkIndex === 0 ? 'light' : 'outline'}>{label}</Action>)}</div>}
            {fallback && entry.rooms && <div className="story__rooms actions" aria-label="Select interior concept">{entry.rooms.map(([label], roomIndex) => <button key={label} type="button" className={`action action--${roomIndex === room ? 'light' : 'outline'}`} aria-pressed={roomIndex === room} onClick={() => setRoom(roomIndex)}>{label}</button>)}</div>}
            {index === chapters.length - 1 && <a className="story__continue" href="#discover"><RiArrowDownLine aria-hidden="true" /> Continue exploring CHIL</a>}
          </div>
          {index === 0 && <div className="story__controls">
            <a href="#chapter-2" className="story__scroll"><RiArrowDownLine aria-hidden="true" /> Scroll to explore</a>
            <div><a href="#discover" className="story__skip">Skip the experience <RiArrowRightUpLine aria-hidden="true" /></a>
              {!device.reduced && !failed && <button type="button" onClick={() => { setReady(false); setManualStills(!manualStills); }}>{manualStills ? 'Enable 3D' : 'Use still images'}</button>}</div>
          </div>}
          {fallback && index > 0 && <span className="image-label">Architectural concept</span>}
        </div>
      </article>)}
    </div>
  </section>;
}
