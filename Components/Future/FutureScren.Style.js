import { StyleSheet } from 'react-native';

export const s = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#000000',
  },
  content: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  title: {
    color: '#39FF14',
    fontFamily: 'pixelFont',
    fontSize: 60,
  },
  subtitle: {
    color: 'white',
    fontFamily: 'pixelFont',
    fontSize: 20,
    marginBottom: 10,
  },
  list: {
    width: '70%',
  },
  titlePhone: {
    fontSize: 44,
  },
  listPhone: {
    width: '100%',
    paddingHorizontal: 8,
  },
});
