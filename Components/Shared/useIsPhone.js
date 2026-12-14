import { useWindowDimensions } from 'react-native';

// true on narrow screens (phones, small windows): pages switch to their phone layout
export const PHONE_MAX_WIDTH = 820;

export default function useIsPhone() {
  const { width } = useWindowDimensions();
  return width > 0 && width < PHONE_MAX_WIDTH;
}
