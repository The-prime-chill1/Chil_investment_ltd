import { RiChat3Line, RiCloseLine } from 'react-icons/ri';
import { lazy, Suspense, useRef, useState } from 'react';
import '../../styles/chat.css';

const ChatPanel = lazy(() => import('./ChatPanel.jsx'));

export default function ChatLauncher() {
  const [open, setOpen] = useState(false);
  const [activated, setActivated] = useState(false);
  const button = useRef(null);
  const close = () => { setOpen(false); button.current?.focus(); };
  return <div className="chat-dock">
    {activated && <Suspense fallback={open && <p className="chat-loading" role="status">Opening chat…</p>}><ChatPanel open={open} onClose={close} /></Suspense>}
    <button ref={button} type="button" className="chat-launcher" aria-label={open ? 'Close CHIL chat' : 'Open CHIL chat'} aria-expanded={open} aria-controls={activated ? 'chil-chat' : undefined} onClick={() => { setActivated(true); setOpen(!open); }}>
      {open ? <RiCloseLine aria-hidden="true" /> : <RiChat3Line aria-hidden="true" />}<span>{open ? 'Close' : 'Chat'}</span>
    </button>
  </div>;
}
