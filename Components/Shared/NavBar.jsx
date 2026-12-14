import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import useIsPhone from './useIsPhone';

const PAGES = [
  { route: '/', text: 'Home' },
  { route: '/Future', text: 'Future' },
  { route: '/Projects', text: 'Projects' },
  { route: '/Socials', text: 'Socials' },
  { route: '/RhinoGame', text: 'RhinoGame' },
  { route: '/About', text: 'About' },
];

// Top navigation bar; `current` is the page we're on (it's hidden from the list)
export default function NavBar({ current }) {
  const router = useRouter();
  const [hovered, setHovered] = useState(null);
  const isPhone = useIsPhone();

  return (
    <View style={styles.navbar}>
      {PAGES.filter(page => page.route !== current).map(page => (
        <Pressable
          key={page.route}
          style={[
            hovered === page.route ? styles.itemHovered : styles.item,
            isPhone && styles.itemPhone,
          ]}
          onPress={() => router.navigate(page.route)}
          onHoverIn={() => setHovered(page.route)}
          onHoverOut={() => setHovered(null)}
        >
          <Text
            style={[
              styles.text,
              hovered === page.route && styles.textHovered,
              isPhone && styles.textPhone,
            ]}
          >
            {page.text}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    borderBottomWidth: 3,
    borderColor: '#39FF14',
  },
  item: {
    margin: 10,
  },
  itemHovered: {
    margin: 7,
  },
  text: {
    color: '#39FF14',
    fontSize: 25,
    padding: 10,
    fontFamily: 'pixelFont',
  },
  textHovered: {
    color: 'white',
    fontSize: 28,
  },
  itemPhone: {
    margin: 0,
  },
  textPhone: {
    fontSize: 18,
    paddingHorizontal: 7,
    paddingVertical: 8,
  },
});
