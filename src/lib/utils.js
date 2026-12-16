export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function scrollToId(id, behavior = 'smooth') {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior, block: 'start' });
}

export function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

export function formatDate(value) {
  if (!value) return '';
  return value;
}
