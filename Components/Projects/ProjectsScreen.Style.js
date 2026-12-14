import { StyleSheet } from 'react-native';

const GREEN = '#39FF14';

export const s = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#000000',
  },
  text: {
    color: GREEN,
    fontSize: 25,
    padding: 10,
    fontFamily: 'pixelFont',
  },
  whiteText: {
    color: 'white',
  },
  whiteBorder: {
    borderColor: 'white',
  },
  icon: {
    color: GREEN,
  },
  flex1: {
    flex: 1,
  },
  flex3: {
    flex: 3,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  // Page layout
  pageContent: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
  },
  sideBarActions: {
    flexDirection: 'row',
    margin: 5,
    justifyContent: 'space-between',
    width: '70%',
  },
  searchBar: {
    flex: 1,
    minWidth: 250,
    borderWidth: 3,
    borderColor: GREEN,
    padding: 5,
    color: GREEN,
    margin: 2,
    fontSize: 16,
    fontFamily: 'pixelFont',
  },
  actionBtn: {
    borderWidth: 3,
    borderColor: GREEN,
    padding: 5,
    margin: 2,
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterCount: {
    color: 'white',
    fontFamily: 'pixelFont',
    fontSize: 14,
    marginLeft: 4,
  },
  filterPanel: {
    width: '70%',
    borderWidth: 3,
    borderColor: GREEN,
    padding: 5,
    margin: 5,
  },
  clearText: {
    color: 'white',
    fontFamily: 'pixelFont',
    fontSize: 16,
    margin: 6,
    textDecorationLine: 'underline',
  },
  mainContent: {
    flex: 4,
    height: '100%',
    width: '70%',
  },
  list: {
    paddingVertical: 5,
  },
  emptyText: {
    color: GREEN,
    fontFamily: 'pixelFont',
    fontSize: 20,
    textAlign: 'center',
    margin: 30,
  },

  // Project card
  card: {
    flexDirection: 'row',
    borderWidth: 3,
    borderColor: GREEN,
    marginVertical: 6,
    padding: 8,
  },
  cardImage: {
    width: 180,
    height: 120,
    marginRight: 12,
    borderWidth: 2,
    borderColor: GREEN,
  },
  cardImageEmpty: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBody: {
    flex: 1,
  },
  cardTitle: {
    color: GREEN,
    fontFamily: 'pixelFont',
    fontSize: 26,
    marginRight: 10,
  },
  statusBadge: {
    borderWidth: 2,
    paddingHorizontal: 6,
    paddingVertical: 1,
    marginVertical: 2,
  },
  statusText: {
    fontFamily: 'pixelFont',
    fontSize: 14,
  },
  dateText: {
    color: '#1fbf0b',
    fontFamily: 'pixelFont',
    fontSize: 15,
    marginVertical: 3,
  },
  bodyText: {
    color: GREEN,
    fontFamily: 'pixelFont',
    fontSize: 17,
    lineHeight: 24,
    marginVertical: 4,
  },

  // Language / status chips
  languageBtn: {
    paddingHorizontal: 5,
    paddingVertical: 3,
    borderWidth: 2,
    borderColor: GREEN,
    margin: 4,
  },
  languageBtnSelected: {
    borderColor: 'white',
    backgroundColor: '#0b2a06',
  },
  chipText: {
    color: GREEN,
    fontFamily: 'pixelFont',
    fontSize: 18,
  },
  chipTextSmall: {
    fontSize: 13,
  },

  // Project page
  detail: {
    paddingVertical: 10,
  },
  detailTitle: {
    color: GREEN,
    fontFamily: 'pixelFont',
    fontSize: 40,
    marginRight: 14,
  },
  summaryText: {
    color: 'white',
    fontFamily: 'pixelFont',
    fontSize: 20,
    marginVertical: 6,
  },
  gallery: {
    marginVertical: 10,
  },
  galleryImage: {
    width: 420,
    height: 270,
    marginRight: 10,
    borderWidth: 2,
    borderColor: GREEN,
  },
  sectionTitle: {
    color: GREEN,
    fontFamily: 'pixelFont',
    fontSize: 26,
    marginTop: 20,
    marginBottom: 6,
    borderBottomWidth: 2,
    borderColor: GREEN,
  },
  update: {
    borderLeftWidth: 3,
    borderColor: GREEN,
    paddingLeft: 12,
    marginVertical: 8,
  },
  updateTitle: {
    color: 'white',
    fontFamily: 'pixelFont',
    fontSize: 19,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: GREEN,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginRight: 8,
    marginVertical: 5,
  },
  buttonText: {
    color: GREEN,
    fontFamily: 'pixelFont',
    fontSize: 17,
    marginLeft: 6,
  },

  // Post generator form
  formColumns: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -5,
  },
  formColumn: {
    flex: 1,
    minWidth: 320,
    marginHorizontal: 5,
  },
  field: {
    marginBottom: 4,
  },
  formLabel: {
    color: GREEN,
    fontSize: 20,
    paddingTop: 10,
    paddingBottom: 4,
    fontFamily: 'pixelFont',
  },
  formField: {
    color: GREEN,
    fontSize: 16,
    padding: 8,
    margin: 2,
    fontFamily: 'pixelFont',
    borderWidth: 2,
    borderColor: GREEN,
  },
  hintText: {
    color: '#1fbf0b',
    fontFamily: 'pixelFont',
    fontSize: 14,
    marginVertical: 4,
  },
  removeBtn: {
    padding: 6,
  },
  updateForm: {
    borderLeftWidth: 3,
    borderColor: GREEN,
    paddingLeft: 8,
    marginVertical: 6,
  },
  codePreview: {
    color: GREEN,
    fontFamily: 'monospace',
    fontSize: 13,
    borderWidth: 2,
    borderColor: GREEN,
    padding: 10,
    marginVertical: 8,
  },

  // Phone layout
  fullWidthPhone: {
    width: '100%',
    paddingHorizontal: 8,
  },
  searchBarPhone: {
    minWidth: 0,
  },
  cardPhone: {
    flexDirection: 'column',
  },
  cardImagePhone: {
    width: '100%',
    height: 170,
    marginRight: 0,
    marginBottom: 8,
  },
  detailTitlePhone: {
    fontSize: 30,
  },
  galleryImagePhone: {
    width: 300,
    height: 190,
  },
});
