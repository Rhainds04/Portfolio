import { useEffect, useState } from 'react';
import { useWindowDimensions } from 'react-native';

// true on narrow screens (phones, small windows): pages switch to their phone layout
export const PHONE_MAX_WIDTH = 820;

export default function useIsPhone() {
  const { width } = useWindowDimensions();
  // The online site is pre-built without knowing the screen size (desktop layout).
  // Switch to the phone layout only once the page is running in the browser,
  // otherwise React complains that the page doesn't match (error #418).
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && width > 0 && width < PHONE_MAX_WIDTH;
}
