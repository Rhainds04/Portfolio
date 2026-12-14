import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import React from 'react';
import { useFonts } from 'expo-font';

import { s } from './FutureScreen.Style';
import NavBar from '../Shared/NavBar';
import useIsPhone from '../Shared/useIsPhone';
import allProjects from '../../data/projects';
import { ProjectCard } from '../Projects/ProjectCard';

// Projects with status "planned" (from data/projects/) show up here
export default function Future() {
  useFonts({
    pixelFont: require('../../assets/fonts/Tiny5-Regular.ttf'),
  });
  const router = useRouter();
  const isPhone = useIsPhone();
  const planned = allProjects.filter(p => p.status === 'planned');

  return (
    <SafeAreaView style={s.mainContainer}>
      <NavBar current="/Future" />
      <ScrollView contentContainerStyle={s.content}>
        <Text style={[s.title, isPhone && s.titlePhone]}>FUTURE</Text>
        <Text style={s.subtitle}>What I want to build and learn next.</Text>
        <View style={[s.list, isPhone && s.listPhone]}>
          {planned.map(project => (
            <ProjectCard
              key={project.id}
              project={project}
              onPress={() => router.navigate({ pathname: '/Projects', params: { id: project.id } })}
            />
          ))}
          {planned.length === 0 ? <Text style={s.subtitle}>Nothing planned yet...</Text> : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
