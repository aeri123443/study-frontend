export function formatPrice(value) {
  return `${value.toLocaleString()}원`;
}

export function formatDate(value) {
  return new Date(value).toLocaleString();
}