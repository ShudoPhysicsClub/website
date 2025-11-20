export function isSmartPhone() {
  if (typeof navigator === 'undefined') {
    return false;
  }

  return /iPhone|Android.+Mobile/i.test(navigator.userAgent);
}
