import { Link } from 'react-router-dom';
import { RiArrowRightUpLine, RiBuilding2Line, RiHome4Line, RiMap2Line, RiPlantLine } from 'react-icons/ri';
import { properties } from '../../data/site.js';

const types = [
  { category: 'Residential Estate', label: 'Residential estates', icon: RiHome4Line },
  { category: 'Premium Estate', label: 'Premium estates', icon: RiBuilding2Line },
  { category: 'Farmland', label: 'Farmland', icon: RiPlantLine },
  { category: 'Premium Investment', label: 'Development land', icon: RiMap2Line },
];

const counts = properties.reduce((totals, property) => ({ ...totals, [property.category]: (totals[property.category] ?? 0) + 1 }), {});

export function PropertyTypeLinks() {
  return <nav className="type-directory" aria-label="Browse properties by type">
    {types.filter(({ category }) => counts[category]).map(({ category, label, icon: Icon }) => <Link key={category} to={`/properties?${new URLSearchParams({ category })}#listings`}>
      <Icon className="type-directory__icon" aria-hidden="true" />
      <span><strong>{label}</strong><small>{counts[category]} {counts[category] === 1 ? 'listing' : 'listings'}</small></span>
      <RiArrowRightUpLine className="type-directory__arrow" aria-hidden="true" />
    </Link>)}
  </nav>;
}

export function PropertyTypeFilters({ value, onChange }) {
  return <div className="type-filters" role="group" aria-label="Quick property type filters">
    <button type="button" aria-pressed={!value} onClick={() => onChange('')}>All properties</button>
    {types.filter(({ category }) => counts[category]).map(({ category, label }) => <button key={category} type="button" aria-pressed={value === category} onClick={() => onChange(category)}>{label}</button>)}
  </div>;
}
