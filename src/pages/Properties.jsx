import { useSearchParams } from 'react-router-dom';
import { RiSearchEyeLine } from 'react-icons/ri';
import { ContactBanner, PageHeader, PropertyCard } from '../components/site/UI.jsx';
import { properties } from '../data/site.js';

const locations = [...new Set(properties.map(property => property.location))];
const categories = [...new Set(properties.map(property => property.category))];
const states = [...new Set(properties.map(property => property.availability))];
const ranges = [
  { value: 'under-5m', label: 'Under ₦5 million', matches: price => price < 5000000 },
  { value: '5m-to-10m', label: '₦5 million to ₦10 million', matches: price => price >= 5000000 && price <= 10000000 },
  { value: 'over-10m', label: 'Over ₦10 million', matches: price => price > 10000000 },
];

function Filter({ name, label, options, params, onChange }) {
  return <label>{label}<select value={params.get(name) ?? ''} onChange={event => onChange(name, event.target.value)}>
    <option value="">Any {label.toLowerCase()}</option>
    {options.map(option => typeof option === 'string' ? <option key={option}>{option}</option> : <option value={option.value} key={option.value}>{option.label}</option>)}
  </select></label>;
}

export default function Properties() {
  const [params, setParams] = useSearchParams();
  const setFilter = (name, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value); else next.delete(name);
    setParams(next, { preventScrollReset: true });
  };
  const range = ranges.find(option => option.value === params.get('price'));
  const results = properties.filter(property => ['location', 'category', 'availability'].every(field => !params.get(field) || params.get(field) === property[field]) && (!range || range.matches(property.price)));
  return <>
    <PageHeader label="The portfolio" title={<>Find the <em>right property.</em></>}>Browse published listings for residential estates, farmland and development land.</PageHeader>
    <section className="section section--washed"><div className="shell">
      <form className="filters" aria-label="Property filters" onSubmit={event => event.preventDefault()}>
        <Filter name="location" label="Location" options={locations} params={params} onChange={setFilter} />
        <Filter name="category" label="Property type" options={categories} params={params} onChange={setFilter} />
        <Filter name="price" label="Price range" options={ranges} params={params} onChange={setFilter} />
        <Filter name="availability" label="Availability" options={states} params={params} onChange={setFilter} />
        <button type="button" className="action action--border" onClick={() => setParams({}, { preventScrollReset: true })}>Reset filters</button>
      </form>
      <p className="results-count" aria-live="polite">{results.length} {results.length === 1 ? 'property' : 'properties'}</p>
      {results.length ? <div className="property-grid">{results.map(property => <PropertyCard property={property} key={property.id} />)}</div> : <div className="empty-state"><RiSearchEyeLine aria-hidden="true" /><h2>No matching properties.</h2><p>Try a different price range or include another location.</p><button className="action action--solid" onClick={() => setParams({}, { preventScrollReset: true })}>Show all properties</button></div>}
      <p className="note">Prices are published asking prices per stated unit. Confirm current prices and availability with our team. Visuals are illustrative, not photographs of the listed sites.</p>
    </div></section>
    <ContactBanner />
  </>;
}
