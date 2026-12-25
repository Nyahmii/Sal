import { Capacitor } from '@capacitor/core';

export const isNative = () => Capacitor.isNativePlatform();
export const isAndroidApp = () => Capacitor.getPlatform() === 'android';
export const isIPhone = () => /iPhone|iPod/.test(navigator.userAgent);

/** Opened from its own Home Screen icon rather than inside a browser tab. */
export const isInstalled = () =>
  window.matchMedia('(display-mode: standalone)').matches || (navigator as any).standalone === true;
