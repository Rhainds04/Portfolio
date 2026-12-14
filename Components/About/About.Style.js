import { StyleSheet } from 'react-native';

const GREEN = '#39FF14';

export const s = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#000000',
  },
  content: {
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 12,
  },
  page: {
    width: '100%',
    maxWidth: 900,
  },
  title: {
    color: GREEN,
    fontFamily: 'pixelFont',
    fontSize: 56,
    textAlign: 'center',
  },
  greeting: {
    color: 'white',
    fontFamily: 'pixelFont',
    fontSize: 30,
    marginVertical: 10,
  },
  bodyText: {
    color: GREEN,
    fontFamily: 'pixelFont',
    fontSize: 18,
    lineHeight: 26,
    marginVertical: 3,
  },
  sectionTitle: {
    color: GREEN,
    fontFamily: 'pixelFont',
    fontSize: 26,
    marginTop: 26,
    marginBottom: 8,
    borderBottomWidth: 2,
    borderColor: GREEN,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -5,
  },
  card: {
    flexGrow: 1,
    flexBasis: '40%',
    minWidth: 240,
    borderWidth: 3,
    borderColor: GREEN,
    padding: 10,
    margin: 5,
  },
  cardTitle: {
    color: 'white',
    fontFamily: 'pixelFont',
    fontSize: 22,
    marginBottom: 4,
  },
  rowWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chip: {
    borderWidth: 2,
    borderColor: GREEN,
    paddingHorizontal: 8,
    paddingVertical: 3,
    margin: 4,
  },
  chipText: {
    color: GREEN,
    fontFamily: 'pixelFont',
    fontSize: 16,
  },
  button: {
    borderWidth: 3,
    borderColor: GREEN,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 10,
    marginVertical: 5,
  },
  buttonText: {
    color: GREEN,
    fontFamily: 'pixelFont',
    fontSize: 18,
  },
  whiteText: {
    color: 'white',
  },
  whiteBorder: {
    borderColor: 'white',
  },
});
