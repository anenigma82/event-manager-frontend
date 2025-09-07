export function toTitle(value: string | null | undefined) {
  if (value == null || value.trim() === '') return '';
  return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
}
