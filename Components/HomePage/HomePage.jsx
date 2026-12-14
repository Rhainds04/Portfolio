import {
  ImageBackground,
  View,
  Pressable,
  Platform,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import useIsPhone from '../Shared/useIsPhone';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';

import { s } from './HomePage.style';

//GIF and PNG
import rhinoGameHomePage from '../../assets/HomePage/RhinoGameHomePage.gif';
import aboutHomePage from '../../assets/HomePage/AboutHomePage.gif';
import socialsHomePage from '../../assets/HomePage/SocialsHomePage.gif';
import futureHomePage from '../../assets/HomePage/FutureHomePage.gif';
import projectsHomePage from '../../assets/HomePage/ProjectsHomePage.gif';
import rhinoGameHomePageHover from '../../assets/HomePage/RhinoGameHomePageHover.png';
import aboutHomePageHover from '../../assets/HomePage/AboutHomePageHover.png';
import socialsHomePageHover from '../../assets/HomePage/SocialsHomePageHover.png';
import futureHomePageHover from '../../assets/HomePage/FutureHomePageHover.png';
import projectsHomePageHover from '../../assets/HomePage/ProjectsHomePageHover.png';

export default function HomePage() {
  const navigation = useNavigation();

  useFonts({
    pixelFont: require('../../assets/fonts/Tiny5-Regular.ttf'),
  });

  const isWeb = Platform.OS === 'web';
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const isPhone = useIsPhone();
  const { width: screenWidth } = useWindowDimensions();

  // Phone layout: same arrangement as on a computer, sized to the screen
  if (isPhone) {
    const gap = 8;
    const tileWidth = (screenWidth - 16 - gap) / 2;
    const smallHeight = (tileWidth * 304) / 480; // the GIFs are 480x304
    const tile = (id, route, gif, hover, height) => (
      <Pressable
        key={id}
        style={[s.phoneTile, { height }, hoveredIndex === id ? s.whiteBorder : s.greenBorder]}
        onPress={() => navigation.navigate(route)}
        onPressIn={() => setHoveredIndex(id)}
        onPressOut={() => setHoveredIndex(null)}
      >
        <ImageBackground
          source={hoveredIndex === id ? hover : gif}
          style={s.backgroundImage}
          resizeMode="cover"
        />
      </Pressable>
    );

    // Narrow phones: one big tile per row, full width, so the tiles fill the screen
    if (screenWidth < 600) {
      const fullWidth = screenWidth - 16;
      const ratio = fullWidth / 480; // the GIFs are 480 pixels wide
      return (
        <SafeAreaView style={s.phoneContainer}>
          <ScrollView contentContainerStyle={[s.phoneContent, { gap }]}>
            {tile('Projects', 'Projects', projectsHomePage, projectsHomePageHover, 656 * ratio)}
            {tile('RhinoGame', 'RhinoGame', rhinoGameHomePage, rhinoGameHomePageHover, 304 * ratio)}
            {tile('Future', 'Future', futureHomePage, futureHomePageHover, 304 * ratio)}
            {tile('Socials', 'Socials', socialsHomePage, socialsHomePageHover, 304 * ratio)}
            {tile('About', 'About', aboutHomePage, aboutHomePageHover, 304 * ratio)}
          </ScrollView>
        </SafeAreaView>
      );
    }

    return (
      <SafeAreaView style={s.phoneContainer}>
        <ScrollView contentContainerStyle={s.phoneContent}>
          <View style={[s.phoneRow, { gap }]}>
            <View style={s.phoneColumn}>
              {tile('Projects', 'Projects', projectsHomePage, projectsHomePageHover, smallHeight * 2 + gap)}
            </View>
            <View style={[s.phoneColumn, { gap }]}>
              {tile('RhinoGame', 'RhinoGame', rhinoGameHomePage, rhinoGameHomePageHover, smallHeight)}
              {tile('Future', 'Future', futureHomePage, futureHomePageHover, smallHeight)}
            </View>
          </View>
          <View style={[s.phoneRow, { gap, marginTop: gap }]}>
            <View style={s.phoneColumn}>
              {tile('Socials', 'Socials', socialsHomePage, socialsHomePageHover, smallHeight)}
            </View>
            <View style={s.phoneColumn}>
              {tile('About', 'About', aboutHomePage, aboutHomePageHover, smallHeight)}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[s.mainContainer, s.pageStyle]}>
      <View style={s.sideColumn}>
        <View
          style={[
            s.container,
            hoveredIndex === 'RhinoGame' ? s.whiteBorder : s.greenBorder,
            hoveredIndex === 'RhinoGame' ? undefined : s.withMargin,
          ]}
        >
          <Pressable
            style={s.box}
            onPress={() => navigation.navigate('RhinoGame')}
            onHoverIn={isWeb ? () => setHoveredIndex('RhinoGame') : undefined}
            onHoverOut={isWeb ? () => setHoveredIndex(null) : undefined}
          >
            <ImageBackground
              source={
                hoveredIndex === 'RhinoGame'
                  ? rhinoGameHomePageHover
                  : rhinoGameHomePage
              }
              style={s.backgroundImage}
            ></ImageBackground>
          </Pressable>
        </View>
        <View
          style={[
            s.container,
            hoveredIndex === 'Future' ? s.whiteBorder : s.greenBorder,
            hoveredIndex === 'Future' ? undefined : s.withMargin,
          ]}
        >
          <Pressable
            style={s.box}
            onPress={() => navigation.navigate('Future')}
            onHoverIn={isWeb ? () => setHoveredIndex('Future') : undefined}
            onHoverOut={isWeb ? () => setHoveredIndex(null) : undefined}
          >
            <ImageBackground
              source={
                hoveredIndex === 'Future' ? futureHomePageHover : futureHomePage
              }
              style={s.backgroundImage}
            />
          </Pressable>
        </View>
      </View>
      <View
        style={[
          s.container,
          hoveredIndex === 'Projects' ? s.whiteBorder : s.greenBorder,
          hoveredIndex === 'Projects' ? undefined : s.withMargin,
        ]}
      >
        <Pressable
          style={[s.box, s.centerBox]}
          onPress={() => navigation.navigate('Projects')}
          onHoverIn={isWeb ? () => setHoveredIndex('Projects') : undefined}
          onHoverOut={isWeb ? () => setHoveredIndex(null) : undefined}
        >
          <ImageBackground
            source={
              hoveredIndex === 'Projects'
                ? projectsHomePageHover
                : projectsHomePage
            }
            style={s.backgroundImage}
          />
        </Pressable>
      </View>
      <View style={s.sideColumn}>
        <View
          style={[
            s.container,
            hoveredIndex === 'Socials' ? s.whiteBorder : s.greenBorder,
            hoveredIndex === 'Socials' ? undefined : s.withMargin,
          ]}
        >
          <Pressable
            style={s.box}
            onPress={() => navigation.navigate('Socials')}
            onHoverIn={isWeb ? () => setHoveredIndex('Socials') : undefined}
            onHoverOut={isWeb ? () => setHoveredIndex(null) : undefined}
          >
            <ImageBackground
              source={
                hoveredIndex === 'Socials'
                  ? socialsHomePageHover
                  : socialsHomePage
              }
              style={s.backgroundImage}
            />
          </Pressable>
        </View>
        <View
          style={[
            s.container,
            hoveredIndex === 'About' ? s.whiteBorder : s.greenBorder,
            hoveredIndex === 'About' ? undefined : s.withMargin,
          ]}
        >
          <Pressable
            style={s.box}
            onPress={() => navigation.navigate('About')}
            onHoverIn={isWeb ? () => setHoveredIndex('About') : undefined}
            onHoverOut={isWeb ? () => setHoveredIndex(null) : undefined}
          >
            <ImageBackground
              source={hoveredIndex === 'About' ? aboutHomePageHover : aboutHomePage}
              style={s.backgroundImage}
            />
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
