import { StyleSheet, Pressable } from 'react-native';
import React, { useState } from 'react';

export const HoverableItem = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Pressable
      style={[s.navigationItem, isHovered && s.hoveredItem]}
      onHoverIn={() => setIsHovered(true)}
      onHoverOut={() => setIsHovered(false)}
    />
  );
};

export const s = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'black',
    padding: 10,
  },
  mobileContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 30,
    textAlign: 'left',
    color: '#39FF14',
    fontFamily: 'pixelFont',
  },
  title: {
    fontSize: 70,
    textAlign: 'center',
    color: '#39FF14',
    fontFamily: 'pixelFont',
  },
  smallerText: {
    fontSize: 20,
    margin: 10,
    textAlign: 'justify',
  },
  whiteText: {
    fontSize: 30,
    textAlign: 'left',
    color: 'white',
    fontFamily: 'pixelFont',
  },
  //Navigation
  navigationContainer: {
    flexDirection: 'column',
    height: '90%',
    width: '28%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  navigationItem: {
    position: 'relative',
    width: '90%',
    height: '20%',
    borderWidth: 3,
    margin: 5,
  },
  hoveredItem: {
    width: '100%',
    transform: [{ rotate: '1deg' }],
  },
  greenBorder: {
    borderColor: '#39FF14',
  },
  whiteBorder: {
    borderColor: '#ffffff',
  },
  //Game
  gameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    width: '70%',
    height: '90%',
  },
  gameBoard: {
    width: '55%',
    height: '100%',
    margin: 3,
  },
  //Side menu
  sideMenuContainer: {
    height: '100%',
    width: '400px',
    justifyContent: 'center',
  },
  sideMenuItem: {
    position: 'relative',
    width: '100%',
    margin: 5,
  },
  gameStatus: {
    flexDirection: 'row',
    width: '100%',
    height: '30%',
    borderWidth: 3,
    borderColor: '#39FF14',
    justifyContent: 'space-between',
  },
  gameStatusImages: {
    width: '35%',
    flexDirection: 'row',
  },
  gameScoreContainer: {
    justifyContent: 'space-around',
    alignContent: 'space-around',
    height: '90%',
    width: '30%',
    margin: 5,
  },
  sideMenuItem2: {
    height: '66%',
  },
  gridContainer: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    alignContent: 'space-around',
  },
  gridItem: {
    width: '48%',
    height: '48%',
    borderWidth: 3,
  },
  gridItemHovered: {
    width: '49%',
    height: '49%',
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  subMenuItem: {
    width: '100%',
    height: '100%',
    borderWidth: '3px',
  },
  menuBackBtn: {
    position: 'relative',
    width: '10%',
    height: '10%',
    margin: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subMenuTitle: {
    flexDirection: 'row',
    width: '100%',
    height: '10%',
    alignItems: 'center',
    margin: 10,
  },
  subMenuContent: {
    marginRight: 40,
    marginLeft: 40,
  },
  smallText: {
    fontSize: 16,
    marginVertical: 4,
  },
  menuButton: {
    borderWidth: 3,
    alignItems: 'center',
    marginBottom: 10,
  },
  skinList: {
    marginHorizontal: 20,
  },
  skinRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 3,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginBottom: 6,
  },
  lockedSkin: {
    opacity: 0.4,
  },
  skinSwatch: {
    width: 16,
    height: 16,
    marginRight: 10,
  },
  //Phone layout
  phoneContainer: {
    flex: 1,
    backgroundColor: 'black',
  },
  phoneContent: {
    padding: 8,
  },
  phoneGame: {
    width: '100%',
  },
  phoneMenus: {
    height: 440,
    marginTop: 10,
  },
});
