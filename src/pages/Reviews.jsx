import { RiStarFill } from 'react-icons/ri';
import { Action, Kicker, PageHeader } from '../components/site/UI.jsx';
import { featuredReviewers } from '../data/reviews.js';
import { company } from '../data/site.js';
import '../styles/reviews.css';

const scores = [1, 2, 3, 4, 5];
const dates = new Intl.DateTimeFormat('en-NG', { dateStyle: 'medium', timeZone: 'Africa/Lagos' });

export default function Reviews() {
  return <>
    <PageHeader label="Customer experience" title={<>CHIL <em>reviews.</em></>}>Read client reviews or share your experience privately.</PageHeader>
    <div className="shell review-shortcuts"><Action to="#write-review" variant="border">Share feedback</Action></div>
    <section className="section section--washed"><div className="shell reviews-layout">
      <div className="reviews-list">
        <Kicker>Client feedback</Kicker><h2>What clients say.</h2>
        {featuredReviewers.map(review => <article className="client-review" id={review.id} key={review.id}>
          {review.quote ? <>
            <div className="client-review__meta">{review.score && <span className="review-stars" role="img" aria-label={`${review.score} out of 5 stars`}>{scores.slice(0, review.score).map(score => <RiStarFill key={score} aria-hidden="true" />)}</span>}{review.published && <time dateTime={review.published}>{dates.format(new Date(review.published))}</time>}</div>
            <blockquote>{review.quote}</blockquote><p><strong>{review.name}</strong></p>
            {review.published && <a className="review-report" href={`mailto:${company.email}?subject=${encodeURIComponent('Report a website review')}&body=${encodeURIComponent(`Review ID: ${review.id}\nReason: `)}`}>Report this review</a>}
          </> : <><p><strong>{review.name}</strong></p><p className="client-review__meta">Review text not yet available.</p></>}
        </article>)}
      </div>
      <div className="reviews-panel" id="write-review"><Kicker>Share your experience</Kicker><h2>Send private feedback.</h2>
        <p>Tell us what went well or what we could improve by contacting our team directly.</p>
        <Action to="/contact#enquiry" variant="outline">Contact the team</Action>
      </div>
    </div></section>
  </>;
}
