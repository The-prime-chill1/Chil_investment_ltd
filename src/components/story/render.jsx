import { createRoot } from 'react-dom/client';
import { RenderPreview } from './World.jsx';
import Interiors from './Interiors.jsx';

createRoot(document.getElementById('root')).render(<RenderPreview frame={new URLSearchParams(window.location.search).get('frame') || 'opening'} interior={<Interiors />} />);
