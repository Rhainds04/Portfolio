import {
  View,
  Platform,
  Text,
  Pressable,
  ImageBackground,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import NavBar from '../Shared/NavBar';
import useIsPhone from '../Shared/useIsPhone';
import { s } from './RhinoGameScreen.Style';
const rhinoGame = '/RhinoGameFiles/rhinoGame.html';
import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useRef, useState } from 'react';
import { useFonts } from 'expo-font';

//NavBar GIF and PNG
import HomePageMenuItemGif from '../../assets/imagesRhinoGame/HomePageMenuItem.gif';
import HomePageMenuItemHoverImage from '../../assets/imagesRhinoGame/HomePageMenuItemHover.png';
import ProjectMenuItemGif from '../../assets/imagesRhinoGame/ProjectPageMenuItem.gif';
import ProjectMenuItemHoverImage from '../../assets/imagesRhinoGame/ProjectPageMenuItemHover.png';
import AboutMenuItemGif from '../../assets/imagesRhinoGame/AboutPageMenuItem.gif';
import AboutMenuItemHoverImage from '../../assets/imagesRhinoGame/AboutPageMenuItemHover.png';
import MenuItemTemplateGif from '../../assets/imagesRhinoGame/MenuItemTemplate.gif';
import MenuItemHoverTemplateGif from '../../assets/imagesRhinoGame/MenuItemHoverTemplate.png';


//Game PNG
import playerHealth0 from '../../assets/imagesRhinoGame/playerHealth/playerHealth1.png';
import playerHealth1 from '../../assets/imagesRhinoGame/playerHealth/playerHealth2.png';
import playerHealth2 from '../../assets/imagesRhinoGame/playerHealth/playerHealth3.png';
import playerHealth3 from '../../assets/imagesRhinoGame/playerHealth/playerHealth4.png';

import playerPower0 from '../../assets/imagesRhinoGame/playerPower/playerPower1.png';
import playerPower1 from '../../assets/imagesRhinoGame/playerPower/playerPower2.png';
import playerPower2 from '../../assets/imagesRhinoGame/playerPower/playerPower3.png';
import playerPower3 from '../../assets/imagesRhinoGame/playerPower/playerPower4.png';

//Game Menu PNG
import settingIcon from '../../assets/imagesRhinoGame/MenuIcons/SettingsIcon1.png';
import settingIconHovered from '../../assets/imagesRhinoGame/MenuIcons/SettingsIcon2.png';
import trophyIcon from '../../assets/imagesRhinoGame/MenuIcons/TrophyIcon1.png';
import trophyIconHovered from '../../assets/imagesRhinoGame/MenuIcons/TrophyIcon2.png';
import howToPlayIcon from '../../assets/imagesRhinoGame/MenuIcons/HowToPlay1.png';
import howToPlayIconHovered from '../../assets/imagesRhinoGame/MenuIcons/HowToPlay2.png';
import skinIcon from '../../assets/imagesRhinoGame/MenuIcons/skinIcon1.png';
import skinIconHovered from '../../assets/imagesRhinoGame/MenuIcons/skinIcon2.png';

export default function RhinoGame() {
  useFonts({
    pixelFont: require('../../assets/fonts/Tiny5-Regular.ttf'),
  });

  const navigation = useNavigation();

  const isWeb = Platform.OS === 'web';
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [hoveredMenuIcon, setHoveredMenuIcon] = useState(null);

  const navItems = [
    {
      route: 'index',
      gif: HomePageMenuItemGif,
      image: HomePageMenuItemHoverImage,
    },
    { route: 'Projects',
      gif: ProjectMenuItemGif,
      image: ProjectMenuItemHoverImage,
     },
    { route: 'About',
      gif: AboutMenuItemGif,
      image: AboutMenuItemHoverImage,
     },
    { route: 'Socials',
      gif: MenuItemTemplateGif,
      image: MenuItemHoverTemplateGif,
     },
  ];

  const gameMenuItems = [
    {
      menu: 'settings',
      icon: settingIcon,
      hoveredIcon: settingIconHovered,
    },
    {
      menu: 'trophy',
      icon: trophyIcon,
      hoveredIcon: trophyIconHovered,
    },
    {
      menu: 'howToPlay',
      icon: howToPlayIcon,
      hoveredIcon: howToPlayIconHovered,
    },
    {
      menu: 'skin',
      icon: skinIcon,
      hoveredIcon: skinIconHovered,
    },
  ];

  const [menuPageOpened, setMenuPageOpened] = useState(false);
  const [settingsOpened, setSettingsOpened] = useState(false);
  const [trophyOpened, setTrophyOpened] = useState(false);
  const [howToPlayOpened, setHowToPlayOpened] = useState(false);
  const [skinOpened, setSkinOpened] = useState(false);

  const [gameData, setGameData] = useState(null);

  const iframeRef = useRef(null);

  // Messages from the Phaser game (health, power, score, skins...)
  useEffect(() => {
    if (!isWeb) return;
    const handleMessage = event => {
      if (event.data && event.data.player) {
        setGameData({ ...event.data });
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  // Commands to the game (skin, pause), then give the keyboard back to the game
  const sendToGame = message => {
    const frame = iframeRef.current;
    if (!frame || !frame.contentWindow) return;
    frame.contentWindow.postMessage(message, '*');
    frame.focus();
  };

  const closeMenu = () => {
    setMenuPageOpened(false);
    setSettingsOpened(false);
    setTrophyOpened(false);
    setHowToPlayOpened(false);
    setSkinOpened(false);
    if (iframeRef.current) iframeRef.current.focus();
  };

  const gameState = gameData ? gameData.gameState : 'menu';

  // On phones: game on top (with its own HUD), menus under it
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();
  const isPhone = useIsPhone();

  const gameFrame = (
    <iframe
      ref={iframeRef}
      src={isPhone ? rhinoGame + '#mobile' : rhinoGame}
      style={{
        width: '100%',
        height: '100%',
        border: '3px solid #39FF14',
        boxSizing: 'border-box',
        touchAction: 'none',
      }}
      scrolling="no"
      title="Phaser Game"
    />
  );

  const statusPanel = (
            <View style={[s.sideMenuItem, s.gameStatus]}>
              <View style={s.gameStatusImages}>
                <View style={s.backgroundImage}>
                  <ImageBackground
                    source={
                      gameData !== null
                        ? gameData.player.power === 3
                          ? playerPower3
                          : gameData.player.power === 2
                            ? playerPower2
                            : gameData.player.power === 1
                              ? playerPower1
                              : playerPower0
                        : playerPower0
                    }
                  />
                </View>
                <View style={s.backgroundImage}>
                  <ImageBackground
                    source={
                      gameData !== null
                        ? gameData.player.health === 3
                          ? playerHealth3
                          : gameData.player.health === 2
                            ? playerHealth2
                            : gameData.player.health === 1
                              ? playerHealth1
                              : playerHealth0
                        : playerHealth3
                    }
                  />
                </View>
              </View>
              <View style={s.gameScoreContainer}>
                <Text style={s.text}>Score:</Text>
                <Text style={s.text}>
                  {gameData !== null ? gameData.player.score : 0}
                </Text>
                <Text style={s.text}>Wave:</Text>

                <Text style={s.text}>
                  {gameData !== null ? gameData.enemySpawner.wavesCount : 0}
                </Text>
              </View>
            </View>
  );

  const menus = (
    <>
            {!menuPageOpened ? (
              <View style={[s.sideMenuItem, s.sideMenuItem2, s.gridContainer]}>
                {gameMenuItems.map((item, index) => (
                  <Pressable
                    key={'menu item' + index}
                    style={
                      hoveredMenuIcon === index
                        ? [s.gridItem, s.gridItemHovered, s.whiteBorder]
                        : [s.gridItem, s.greenBorder]
                    }
                    onPress={() => {
                      if (item.menu === 'settings') {
                        setSettingsOpened(true);
                      } else if (item.menu === 'trophy') {
                        setTrophyOpened(true);
                      } else if (item.menu === 'howToPlay') {
                        setHowToPlayOpened(true);
                      } else {
                        setSkinOpened(true);
                      }

                      setMenuPageOpened(true);
                    }}
                    onHoverIn={() => setHoveredMenuIcon(index)}
                    onHoverOut={() => setHoveredMenuIcon(null)}
                  >
                    <ImageBackground
                      source={
                        hoveredMenuIcon === index ? item.hoveredIcon : item.icon
                      }
                      style={s.backgroundImage}
                    />
                  </Pressable>
                ))}
              </View>
            ) : undefined}
            {menuPageOpened && settingsOpened ? (
              <View style={[s.sideMenuItem, s.sideMenuItem2]}>
                <View style={[s.subMenuItem, s.greenBorder]}>
                  <SubMenuTitle
                    title="Settings"
                    id="settingsBackBtn"
                    hovered={hoveredMenuIcon}
                    setHovered={setHoveredMenuIcon}
                    onBack={closeMenu}
                  />
                  <View style={s.subMenuContent}>
                    <Pressable
                      style={[
                        s.menuButton,
                        hoveredMenuIcon === 'pauseBtn' ? s.whiteBorder : s.greenBorder,
                      ]}
                      onPress={() => sendToGame({ type: 'togglePause' })}
                      onHoverIn={() => setHoveredMenuIcon('pauseBtn')}
                      onHoverOut={() => setHoveredMenuIcon(null)}
                      disabled={gameState !== 'running' && gameState !== 'paused'}
                    >
                      <Text
                        style={[
                          hoveredMenuIcon === 'pauseBtn' ? s.whiteText : s.text,
                          s.smallerText,
                        ]}
                      >
                        {gameState === 'paused' ? 'Resume game' : 'Pause game'}
                      </Text>
                    </Pressable>
                    <Text style={[s.text, s.smallerText]}>Controls</Text>
                    <Text style={[s.text, s.smallText]}>Move: WASD or arrows</Text>
                    <Text style={[s.text, s.smallText]}>Heal: SPACE (full power)</Text>
                    <Text style={[s.text, s.smallText]}>Shield: E (full power)</Text>
                    <Text style={[s.text, s.smallText]}>Pause: P or ESC</Text>
                  </View>
                </View>
              </View>
            ) : undefined}
            {menuPageOpened && trophyOpened ? (
              <View style={[s.sideMenuItem, s.sideMenuItem2]}>
                <View style={[s.subMenuItem, s.greenBorder]}>
                  <SubMenuTitle
                    title="Records"
                    id="trophyBackButton"
                    hovered={hoveredMenuIcon}
                    setHovered={setHoveredMenuIcon}
                    onBack={closeMenu}
                  />
                  <View style={s.subMenuContent}>
                    <Text style={[s.text, s.smallerText]}>
                      Best score: {gameData ? gameData.bestScore : 0}
                    </Text>
                    <Text style={[s.text, s.smallerText]}>
                      Best wave: {gameData ? gameData.bestWave : 0}
                    </Text>
                    <Text style={[s.text, s.smallText]}>
                      Reach higher waves to unlock new skins!
                    </Text>
                  </View>
                </View>
              </View>
            ) : undefined}
            {menuPageOpened && howToPlayOpened ? (
              <View style={[s.sideMenuItem, s.sideMenuItem2]}>
                <View style={[s.subMenuItem, s.greenBorder]}>
                  <SubMenuTitle
                    title="How to Play"
                    id="howToPlayBackButton"
                    hovered={hoveredMenuIcon}
                    setHovered={setHoveredMenuIcon}
                    onBack={closeMenu}
                  />
                  <View style={s.subMenuContent}>
                    <Text style={[s.text, s.smallText]}>
                      1. Click the game, then press SPACE to start.
                    </Text>
                    <Text style={[s.text, s.smallText]}>
                      2. Dodge walls, bullets and lasers. Only the middle of the
                      rhino can get hit!
                    </Text>
                    <Text style={[s.text, s.smallText]}>
                      3. Collect 3 orbs to fill your power. Then press SPACE to
                      heal or E for a shield.
                    </Text>
                    <Text style={[s.text, s.smallText]}>
                      4. Every wave is harder. Try to get the best score you can
                      :{')'}
                    </Text>
                  </View>
                </View>
              </View>
            ) : undefined}
            {menuPageOpened && skinOpened ? (
              <View style={[s.sideMenuItem, s.sideMenuItem2]}>
                <View style={[s.subMenuItem, s.greenBorder]}>
                  <SubMenuTitle
                    title="Skins"
                    id="skinBackButton"
                    hovered={hoveredMenuIcon}
                    setHovered={setHoveredMenuIcon}
                    onBack={closeMenu}
                  />
                  <View style={s.skinList}>
                    {(gameData ? gameData.skins : []).map(skin => {
                      const selected = gameData.skin === skin.id;
                      const hovered = hoveredMenuIcon === 'skin-' + skin.id;
                      return (
                        <Pressable
                          key={skin.id}
                          style={[
                            s.skinRow,
                            selected || hovered ? s.whiteBorder : s.greenBorder,
                            !skin.unlocked && s.lockedSkin,
                          ]}
                          disabled={!skin.unlocked}
                          onPress={() => sendToGame({ type: 'setSkin', skin: skin.id })}
                          onHoverIn={() => setHoveredMenuIcon('skin-' + skin.id)}
                          onHoverOut={() => setHoveredMenuIcon(null)}
                        >
                          <View style={[s.skinSwatch, { backgroundColor: skin.color }]} />
                          <Text style={[selected ? s.whiteText : s.text, s.smallText]}>
                            {skin.unlocked
                              ? skin.name + (selected ? ' (on)' : '')
                              : skin.name + ' - wave ' + skin.unlockWave}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </View>
              </View>
            ) : undefined}
    </>
  );

  if (isPhone) {
    return (
      <View style={s.phoneContainer}>
        <NavBar current="/RhinoGame" />
        <ScrollView contentContainerStyle={s.phoneContent}>
          <View style={[s.phoneGame, { height: Math.max(420, screenHeight - 170) }]}>
            {gameFrame}
          </View>
          <View style={s.phoneMenus}>{menus}</View>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={s.container}>
      {isWeb ? (
        <View style={s.navigationContainer}>
          <View style={[s.navigationItem, { height: '15%', width: '110%' }]}>
            <Text
              style={[
                s.title,
                { textAlign: 'center', fontSize: 75, fontWeight: '500' },
              ]}
            >
              RHINO GAME
            </Text>
          </View>
          {navItems.map((item, index) => (
            <Pressable
              key={item.route}
              style={[
                s.navigationItem,
                hoveredIndex === index ? s.whiteBorder : s.greenBorder,
                hoveredIndex === index && s.hoveredItem,
              ]}
              onPress={() => navigation.navigate(item.route)}
              onHoverIn={isWeb ? () => setHoveredIndex(index) : undefined}
              onHoverOut={isWeb ? () => setHoveredIndex(null) : undefined}
            >
              <ImageBackground
                source={hoveredIndex === index ? item.image : item.gif}
                style={s.backgroundImage}
              ></ImageBackground>
            </Pressable>
          ))}
        </View>
      ) : undefined}
      <View style={s.gameContainer}>
        <View style={s.gameBoard}>
          {isWeb ? (
            gameFrame
          ) : (
            <View style={s.mobileContent}>
              <Text style={s.text}>This game is not available on mobile.</Text>
              {/* Vous pouvez ajouter d'autres composants ou contenus ici pour mobile */}
            </View>
          )}
        </View>
        {isWeb ? (
          <View style={s.sideMenuContainer}>
            {statusPanel}
            {menus}
          </View>
        ) : undefined}
      </View>
    </View>
  );
}

// Title row of a side menu page, with the '<' back button
function SubMenuTitle({ title, id, hovered, setHovered, onBack }) {
  return (
    <View style={s.subMenuTitle}>
      <Pressable
        style={s.menuBackBtn}
        onPress={onBack}
        onHoverIn={() => setHovered(id)}
        onHoverOut={() => setHovered(null)}
      >
        <Text style={hovered === id ? s.whiteText : s.text}>{'<'}</Text>
      </Pressable>
      <Text style={s.text}>{title}</Text>
    </View>
  );
}
