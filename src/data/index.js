const available = 'Available';
const enquire = 'Enquire for availability';
const ibadan = 'Ibadan, Oyo State';
const epe = 'Epe, Lagos State';
const oyo = 'Oyo State';
const deed = 'Deed of Assignment';

export const ESTATES = [
  { id: 1, name: 'Oluyole Elites City', category: 'Residential Estate', location: ibadan, price: 7000000, priceNote: 'per plot', doc: 'C of O', availability: available },
  { id: 2, name: 'Porch Estate', category: 'Residential Estate', location: ibadan, price: 4000000, priceNote: 'per plot', doc: 'R of O', availability: enquire },
  { id: 3, name: 'Royal Crown Estate', category: 'Premium Estate', location: epe, price: 9000000, priceNote: 'per plot', doc: 'C of O', availability: available },
  { id: 4, name: 'Victory Garden City', category: 'Premium Estate', location: epe, price: 10000000, priceNote: 'per plot', doc: 'C of O', availability: available },
  { id: 5, name: 'Alaseyori Estate', category: 'Residential Estate', location: ibadan, price: 6000000, priceNote: 'per plot', doc: deed, availability: available },
  { id: 6, name: 'Ibugbe Alafia Estate', category: 'Residential Estate', location: ibadan, price: 8000000, priceNote: 'per plot', doc: 'C of O', availability: available },
];

export const FARMLANDS = [
  { id: 101, name: 'Alubarika Farmland', category: 'Farmland', location: oyo, price: 3000000, priceNote: 'per acre', doc: deed, availability: available },
  { id: 102, name: 'Omititun Farmland', category: 'Farmland', location: oyo, price: 2500000, priceNote: 'per acre', doc: deed, availability: available },
];

export const PREMIUM_PROPERTY = { id: 999, name: '24 Acres of Land', category: 'Premium Investment', location: ibadan, price: 15000000, priceNote: 'per acre', doc: 'C of O', availability: enquire };
