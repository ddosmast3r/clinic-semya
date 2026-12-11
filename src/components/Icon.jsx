const paths = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowUp: '<path d="M7 17 17 7M7 7h10v10"/>',
  phone: '<path d="M8.4 3.5 10 7.2 7.8 9a15.5 15.5 0 0 0 7.2 7.2l1.8-2.2 3.7 1.6-.4 4c-.1.8-.8 1.4-1.6 1.4A16.5 16.5 0 0 1 3 5.5c0-.8.6-1.5 1.4-1.6l4-.4Z"/>',
  map: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  heart: '<path d="M20.8 5.8a5.4 5.4 0 0 0-7.6 0L12 7l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6L12 22l8.8-8.6a5.4 5.4 0 0 0 0-7.6Z"/><path d="M7 12h3l1.5-3 2 6 1.5-3h2"/>',
  tooth: '<path d="M12 5.5C9 2 4 3.5 4 8c0 3 2 4 2.5 7 .5 3 1 6 2.5 6 2 0 1-5 3-5s1 5 3 5c1.5 0 2-3 2.5-6 .5-3 2.5-4 2.5-7 0-4.5-5-6-8-2.5Z"/><path d="M9 7c1.5 1 4.5 1 6 0"/>',
  shield: '<path d="M12 3 4 6v5c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6l-8-3Z"/><path d="M8 12h8M12 8v8"/>',
  pulse: '<path d="M3 12h4l2-6 4 12 2-6h6"/><circle cx="12" cy="12" r="10"/>',
  cross: '<circle cx="12" cy="12" r="9"/><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3Z"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M8 14h2M14 14h2M8 17h2"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  play: '<path d="m9 5 11 7-11 7V5Z"/>',
  pause: '<path d="M9 5v14m6-14v14"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  quote: '<path d="M9 11H4a5 5 0 0 1 5-5v11a3 3 0 0 1-3 3M20 11h-5a5 5 0 0 1 5-5v11a3 3 0 0 1-3 3"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h3a3 3 0 0 0 0-6h2a3 3 0 0 0 3-3V8"/>',
  doc: '<path d="M6 3h8l4 4v14H6V3Z"/><path d="M14 3v5h4M9 12h6M9 16h6"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M17 14a5 5 0 0 1 4 5v1"/>',
  equipment: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4M7 11l2-3 2 5 2-4 2 2h3"/>',
};

export function Icon({ name, className = '' }) {
  return <svg className={`icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: paths[name] || paths.cross }} />;
}
