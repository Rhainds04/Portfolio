import { View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { useFonts } from 'expo-font';

import { s } from './About.Style';
import NavBar from '../Shared/NavBar';

// ---- Edit your About page here ----
const ABOUT = {
  greeting: "Hi, I'm Rhino!",
  intro: [
    "I'm a software engineering student at ÉTS (École de technologie supérieure) in Montréal.",
    'I like building things that mix code and creativity: games, 3D art, music and anything in between.',
  ],
  interests: [
    { title: 'Game dev', text: 'Making games, from small browser games like Rhino Game to bigger projects.' },
    { title: '3D art', text: 'Modeling in Blender and drawing pixel art.' },
    { title: 'Music', text: "I'm part of a music collective." },
    { title: 'Electronics', text: 'Learning by building little gadgets.' },
  ],
  skills: ['JavaScript', 'TypeScript', 'React Native', 'Python', 'Java', 'Phaser', 'Git'],
};
// ------------------------------------

const LinkButton = ({ label, route }) => {
  const router = useRouter();
  const [hovered, setHovered] = useState(false);
  return (
    <Pressable
      style={[s.button, hovered && s.whiteBorder]}
      onPress={() => router.navigate(route)}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
    >
      <Text style={[s.buttonText, hovered && s.whiteText]}>{label}</Text>
    </Pressable>
  );
};

export default function About() {
  useFonts({
    pixelFont: require('../../assets/fonts/Tiny5-Regular.ttf'),
  });

  return (
    <SafeAreaView style={s.mainContainer}>
      <NavBar current="/About" />
      <ScrollView contentContainerStyle={s.content}>
        <View style={s.page}>
          <Text style={s.title}>ABOUT ME</Text>
          <Text style={s.greeting}>{ABOUT.greeting}</Text>
          {ABOUT.intro.map((line, i) => (
            <Text key={i} style={s.bodyText}>
              {line}
            </Text>
          ))}

          <Text style={s.sectionTitle}>WHAT I'M INTO</Text>
          <View style={s.grid}>
            {ABOUT.interests.map(item => (
              <View key={item.title} style={s.card}>
                <Text style={s.cardTitle}>{item.title}</Text>
                <Text style={s.bodyText}>{item.text}</Text>
              </View>
            ))}
          </View>

          <Text style={s.sectionTitle}>SKILLS</Text>
          <View style={s.rowWrap}>
            {ABOUT.skills.map(skill => (
              <View key={skill} style={s.chip}>
                <Text style={s.chipText}>{skill}</Text>
              </View>
            ))}
          </View>

          <Text style={s.sectionTitle}>SEE MORE</Text>
          <View style={s.rowWrap}>
            <LinkButton label="My projects" route="/Projects" />
            <LinkButton label="What's next" route="/Future" />
            <LinkButton label="Contact me" route="/Socials" />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
