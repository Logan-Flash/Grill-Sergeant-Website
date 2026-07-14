export function sanitizeTextInput(value: string) {
  return value.trim().replace(/\s+/g, " ");
}

export function sanitizeEmailInput(value: string) {
  return sanitizeTextInput(value).toLowerCase();
}