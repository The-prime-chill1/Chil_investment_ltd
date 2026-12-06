import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { RiStarFill } from 'react-icons/ri';
import { Action, Kicker, PageHeader } from '../components/site/UI.jsx';
import { featuredReviewers } from '../data/reviews.js';
import { company } from '../data/site.js';
import '../styles/reviews.css';

const scores = [1, 2, 3, 4, 5];
const dates = new Intl.DateTimeFormat('en-NG', { dateStyle: 'medium', timeZone: 'Africa/Lagos' });
const refreshDelay = 15000;

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [availability, setAvailability] = useState('loading');
  const [notice, setNotice] = useState('');
  const [publishing, setPublishing] = useState(false);

  useEffect(() => {
    if (publishing) return undefined;
    let request;
    let timer;
    let stopped = false;

    async function refresh() {
      window.clearTimeout(timer);
      if (document.hidden || request || stopped) return;
      const controller = new AbortController();
      request = controller;
      const timeout = window.setTimeout(() => controller.abort(), 8000);
      let retry = true;
      try {
        const response = await fetch('/api/reviews', { signal: controller.signal });
        if (!response.ok) throw new Error('Review retrieval failed');
        const payload = await response.json();
        if (stopped) return;
        setReviews(payload.reviews);
        setAvailability(payload.canPublish ? 'ready' : 'unavailable');
        retry = payload.canPublish;
      } catch {
        if (!stopped) setAvailability(current => current === 'loading' ? 'unavailable' : current);
      } finally {
        window.clearTimeout(timeout);
        request = undefined;
        if (retry && !document.hidden && !stopped) timer = window.setTimeout(refresh, refreshDelay);
      }
    }

    document.addEventListener('visibilitychange', refresh);
    refresh();
    return () => {
      stopped = true;
      request?.abort();
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [publishing]);

  async function publishReview(event) {
    event.preventDefault();
    if (publishing || availability !== 'ready') return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    setPublishing(true);
    setNotice('');
    try {
      const response = await fetch('/api/reviews', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: fields.get('name'), quote: fields.get('review'), score: Number(fields.get('score')), consent: fields.has('consent') }) });
      const payload = await response.json();
      if (!response.ok) { setNotice(payload.error || 'Could not publish your review.'); return; }
      setReviews(current => [payload.review, ...current].slice(0, 100));
      form.reset();
      setNotice('Your review is now public and appears at the top of the list.');
    } catch { setNotice('Your review could not be confirmed. Check the list before trying again.'); }
    finally { setPublishing(false); }
  }

  return <>
    <PageHeader label="Customer experience" title={<>CHIL <em>reviews.</em></>}>Read client feedback or share your own experience.</PageHeader>
    <div className="shell review-shortcuts"><Action to="#write-review" variant="border">Write a review</Action></div>
    <section className="section section--washed"><div className="shell reviews-layout">
      <div className="reviews-list">
        <Kicker>Client feedback</Kicker><h2>What clients say.</h2>
        {[...reviews, ...featuredReviewers].map(review => <article className="client-review" id={review.id} key={review.id}>
          {review.quote ? <>
            <div className="client-review__meta">{review.score && <span className="review-stars" role="img" aria-label={`${review.score} out of 5 stars`}>{scores.slice(0, review.score).map(score => <RiStarFill key={score} aria-hidden="true" />)}</span>}{review.published && <time dateTime={review.published}>{dates.format(new Date(review.published))}</time>}</div>
            <blockquote>{review.quote}</blockquote><p><strong>{review.name}</strong></p>
            {review.published && <a className="review-report" href={`mailto:${company.email}?subject=${encodeURIComponent('Report a website review')}&body=${encodeURIComponent(`Review ID: ${review.id}\nReason: `)}`}>Report this review</a>}
          </> : <><p><strong>{review.name}</strong></p><p className="client-review__meta">Review text not yet available.</p></>}
        </article>)}
      </div>
      <div className="reviews-panel" id="write-review"><Kicker>Share your experience</Kicker><h2>Write a review.</h2>
        <p>Tell us what went well or what we could improve. For private feedback, <Link to="/contact#enquiry">contact the team</Link>.</p>
        {availability === 'unavailable' && <p role="status" className="review-status">Online publishing is not available right now. You can <Link to="/contact#enquiry">send private feedback to our team</Link>.</p>}
        <form className="review-form" aria-describedby="review-privacy" onSubmit={publishReview}>
          <label className="review-field">Display name <small>(optional)</small><input name="name" maxLength={65} placeholder="Leave blank to publish anonymously" /></label>
          <fieldset><legend>Your rating</legend><div className="rating-options">{scores.map(score => <label key={score}><input type="radio" name="score" value={score} required /><span>{score}<RiStarFill aria-hidden="true" /><span className="visually-hidden"> {score === 1 ? 'star' : 'stars'}</span></span></label>)}</div></fieldset>
          <label className="review-field">Your review<textarea name="review" rows={5} required minLength={10} maxLength={1200} placeholder="Describe your own experience with CHIL" /></label>
          <label className="review-consent"><input type="checkbox" name="consent" required /> <span>I understand that my review and optional display name will become public as soon as I submit it.</span></label>
          <p className="note" id="review-privacy">Leave out contact details, links and financial information. Read our <Link to="/privacy-policy#public-reviews">Privacy Policy</Link>.</p>
          <button className="action action--solid" type="submit" disabled={publishing || availability !== 'ready'}>{publishing ? 'Publishing…' : availability === 'loading' ? 'Checking availability…' : 'Publish review'}</button>
          {notice && <p className="review-status" role="status">{notice}</p>}
        </form>
      </div>
    </div></section>
  </>;
}
