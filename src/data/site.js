import { ESTATES, FARMLANDS, PREMIUM_PROPERTY } from './index.js';

const ukPhone = '+447564832492';

export const company = {
  name: 'CHIL INVESTMENT LTD', url: 'https://chil-investment-ltd.vercel.app',
  tagline: 'SMART INVESTMENT. GREAT ROI.', founder: 'Lam Ta Ololade', email: 'chilinvestmentltd@gmail.com',
  phones: ['+234 815 630 9666', '+234 806 470 2277', '+234 905 477 7770'],
  contactChannels: [
    { label: 'Channel 1 — UK', phone: ukPhone, note: 'Faster response' },
    { label: 'Channel 2 — Nigeria', phone: '+2349011918904' },
  ],
  whatsapp: ukPhone.replace(/\D/g, ''),
  regions: ['Lagos', 'Ogun', 'Oyo'],
};

export const offices = [
  { name: 'Lagos office', area: 'Awoyaya / Ibeju-Lekki, Lagos', address: 'Suite G14/21, Yomade (Awoyaya) Shopping Complex, Awoyaya, Ibeju-Lekki, Lagos State' },
  { name: 'Ibadan office', area: 'Eleyele, Ibadan', address: 'Suite 68, Nigerian Army Shopping Complex Phase II, Mobile Gate Bus Stop, Eleyele, Ibadan, Oyo State' },
];

export const concepts = {
  opening: { src: '/visuals/opening.webp', alt: 'Architectural concept of a modern pavilion in rolling green terrain' },
  land: { src: '/visuals/land.webp', alt: 'Illustrative aerial view of undeveloped terrain and surveyed plots' },
  estate: { src: '/visuals/estate.webp', alt: 'Architectural concept of contemporary homes on a landscaped estate street' },
  interior: { src: '/visuals/interior.webp', alt: 'Architectural concept of an open-plan kitchen with a central island' },
  living: { src: '/visuals/living.webp', alt: 'Architectural concept of a furnished living room overlooking the estate' },
  outlook: { src: '/visuals/outlook.webp', alt: 'Illustrative aerial masterplan with homes, roads and landscaped grounds' },
  exterior: { src: '/visuals/exterior.webp', alt: 'Architectural concept of a two-storey home and garden' },
  bedroom: { src: '/visuals/bedroom.webp', alt: 'Architectural concept of a furnished bedroom' },
  bath: { src: '/visuals/bath.webp', alt: 'Architectural concept of a bathroom with stone finishes' },
};

const descriptions = {
  1: 'Residential plots at Oluyole Elites City in Ibadan.', 2: 'Residential plots at Porch Estate in Ibadan.',
  3: 'Estate plots at Royal Crown Estate in Epe, Lagos.', 4: 'Estate plots at Victory Garden City in Epe, Lagos.',
  5: 'Residential plots at Alaseyori Estate in Ibadan.', 6: 'Residential plots at Ibugbe Alafia Estate in Ibadan.',
  101: 'Agricultural land listed for farming and land ownership in Oyo State.',
  102: 'Agricultural land listed in Oyo State. Ask the team about access and intended agricultural use.',
  999: 'A consolidated land offering in Ibadan. Ask the team about permitted development and parcel specifications.',
};

const estateImages = [concepts.exterior, concepts.estate, concepts.outlook];

export const properties = [...ESTATES, ...FARMLANDS, PREMIUM_PROPERTY].map((property, index) => {
  const isEstate = index < ESTATES.length;
  return {
    id: property.id, slug: property.name.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-'),
    name: property.name, category: property.category, location: property.location, price: property.price,
    unit: property.priceNote, documentation: property.doc,
    availability: property.availability,
    description: descriptions[property.id],
    gallery: isEstate
      ? [estateImages[index % estateImages.length], ...estateImages.filter((_, imageIndex) => imageIndex !== index % estateImages.length)]
      : [concepts.land, concepts.opening],
  };
});

export const developments = properties.filter(property => property.category.endsWith('Estate'));
export const prices = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 });
export const mapLink = (address) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
export const phoneLink = (phone) => `tel:${phone.replaceAll(' ', '')}`;
export const whatsappLink = (message) => `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`;

export const chapters = [
  { label: 'The introduction', title: 'Building value. Creating futures.', image: concepts.opening },
  { label: 'From land to possibility', title: 'It starts with a vision.', body: 'Every great development begins with a vision. At CHIL INVESTMENT LTD, we turn opportunities into lasting value.', image: concepts.land },
  { label: 'The development experience', title: 'A place to put down roots.', body: 'See how roads, homes and shared spaces fit together before the first foundation is laid.', image: concepts.estate },
  { label: 'The property experience', title: 'Step inside.', body: 'Tour the living room, kitchen, bedroom and bathroom to see how light and layout shape everyday life.', image: concepts.living, rooms: [['Living room', concepts.living], ['Kitchen', concepts.interior], ['Bedroom', concepts.bedroom], ['Bathroom', concepts.bath]] },
  { label: 'The investment opportunity', title: 'Invest with intention.', body: 'Your investment is more than a transaction. It is a decision about the future.', image: concepts.outlook, links: [{ to: '/investments', label: 'Explore Investment Opportunities' }] },
  { label: 'The next chapter', title: 'Your future starts with the right investment.', body: 'Discover the possibilities with CHIL INVESTMENT LTD.', image: concepts.outlook, links: [{ to: '/properties', label: 'Explore Properties' }, { to: '/contact?mode=inspection#enquiry', label: 'Book an Inspection' }, { to: '/contact', label: 'Contact Our Team' }] },
];
