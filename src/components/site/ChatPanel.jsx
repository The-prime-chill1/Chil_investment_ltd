import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { RiArrowUpLine, RiCloseLine } from 'react-icons/ri';
import { coronationOffer, isCoronationOfferOpen, offerEndDate } from '../../data/promotions.js';
import { prices, properties } from '../../data/site.js';

const suggested = ['How do I book an inspection?', 'Where does CHIL operate?', 'Tell me about the farmland offer.'];

function conversationalAnswer(question) {
  const phrase = question.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  if (/^(?:(?:h(?:e*l+o+|i+|e+y+|iya)|good (?:morning|afternoon|evening))(?: (?:there|chil))?(?: how are you)?|how are you|help)$/.test(phrase)) {
    return { text: 'Hi there! How can I help? You can ask about properties, inspections, our offices or the farmland offer.', suggest: true };
  }
  if (/^(?:thanks(?: a lot)?|thank you(?: very much)?|thx)$/.test(phrase)) {
    return { text: 'You’re welcome! Let me know if you have another question about CHIL.' };
  }
  return null;
}

function knownAnswer(question) {
  if (/\b(?:inspection|site visit)\b/i.test(question)) return { text: 'Choose a property and a preferred date on our inspection form. Send the prepared message and wait for our team to confirm before travelling.', to: '/contact?mode=inspection#enquiry', label: 'Request an inspection' };
  if (/\b(?:offer|promo(?:tion)?|coronation|free acre)\b/i.test(question)) return { text: isCoronationOfferOpen() ? `Buy two acres of eligible farmland and get one free for ${prices.format(coronationOffer.price)} total, through ${offerEndDate}. Ask the team which plots qualify.` : 'The coronation farmland offer has ended. Browse our current listings or contact the team.', to: `/news#${coronationOffer.id}`, label: 'Read the announcement' };
  if (/\b(?:office|offices|operate|regions?)\b/i.test(question)) return { text: 'CHIL operates across Lagos, Ogun and Oyo. Our offices are in Awoyaya / Ibeju-Lekki and Eleyele, Ibadan.', to: '/contact#offices', label: 'Find an office' };
  if (/\b(?:review|reviews|testimonials?)\b/i.test(question)) return { text: 'Read featured client reviews or find out how to share feedback privately on the Reviews page.', to: '/reviews', label: 'Read reviews' };
  return null;
}

const intro = { text: 'Hi, I’m the CHIL website assistant. Ask about available listings, inspections, office locations or the farmland offer.' };
const fallback = { text: 'I couldn’t answer that here. Our team can help with the latest property details and enquiries.', to: '/contact#enquiry', label: 'Contact CHIL' };

function listingAnswer(question) {
  const listing = properties.find(property => question.toLowerCase().includes(property.name.toLowerCase()));
  return listing && { text: `${listing.name} is listed in ${listing.location} at ${prices.format(listing.price)} ${listing.unit}. Confirm current pricing and availability with CHIL.`, to: `/properties/${listing.slug}`, label: 'View property details' };
}

export default function ChatPanel({ open, onClose }) {
  const [messages, setMessages] = useState([intro]);
  const [value, setValue] = useState('');
  const input = useRef(null);
  const log = useRef(null);

  useEffect(() => { if (open) input.current?.focus({ preventScroll: true }); }, [open]);
  useEffect(() => { if (open) log.current.scrollTop = log.current.scrollHeight; }, [messages, open]);

  function ask(draft) {
    const question = draft.trim();
    if (!question) return;
    setValue('');
    const answer = /[^\s@]+@[^\s@]+\.[a-z]{2,}|(?:\+?\d[\s()-]*){8,}/i.test(question)
      ? { text: 'Please remove phone numbers, email addresses or payment details before asking.' }
      : knownAnswer(question) ?? conversationalAnswer(question) ?? listingAnswer(question) ?? fallback;
    setMessages(current => [...current, { text: question, visitor: true }, answer].slice(-30));
  }

  return <section id="chil-chat" className="chat-panel" hidden={!open} aria-label="CHIL website chat" onKeyDown={event => { if (event.key === 'Escape') { event.preventDefault(); onClose(); } }}>
    <header><div><strong>CHIL Chat</strong><p>Property help and site information</p></div><button type="button" aria-label="Close chat panel" onClick={onClose}><RiCloseLine aria-hidden="true" /></button></header>
    <div ref={log} className="chat-log" role="log" aria-label="Conversation">
      {messages.map((message, index) => <div key={index} className={`chat-message${message.visitor ? ' chat-message--visitor' : ''}`}><span className="visually-hidden">{message.visitor ? 'You: ' : 'CHIL: '}</span><p>{message.text}</p>{message.to && <Link to={message.to} onClick={onClose}>{message.label}</Link>}</div>)}
    </div>
    {(messages.length === 1 || messages.at(-1)?.suggest) && <div className="chat-suggestions" aria-label="Suggested questions">{suggested.map(question => <button type="button" key={question} onClick={() => ask(question)}>{question}</button>)}</div>}
    <form onSubmit={event => { event.preventDefault(); ask(value); }}>
      <label className="visually-hidden" htmlFor="chat-input">Ask a question</label><div className="chat-composer"><input ref={input} id="chat-input" value={value} onChange={event => setValue(event.target.value)} maxLength={400} placeholder="Ask about CHIL…" autoComplete="off" aria-describedby="chat-privacy" /><button type="submit" aria-label="Send question" disabled={!value.trim()}><RiArrowUpLine aria-hidden="true" /></button></div>
      <p id="chat-privacy">This chat runs in your browser. Don’t share personal or financial details. <Link to="/privacy-policy#website-chat" onClick={onClose}>Privacy</Link></p>
    </form>
  </section>;
}
