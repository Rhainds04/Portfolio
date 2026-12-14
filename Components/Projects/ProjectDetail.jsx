import { View, Text, Pressable, Image, ScrollView, Linking } from 'react-native';
import { useRouter } from 'expo-router';
import Head from 'expo-router/head';
import React, { useState } from 'react';
import Icon from '@expo/vector-icons/MaterialIcons';
import { s } from './ProjectsScreen.Style';
import { StatusBadge } from './StatusBadge';
import { LanguagePressable } from './LanguagePressable';
import { dateRange, formatDate } from './projectUtils';
import useIsPhone from '../Shared/useIsPhone';

const HoverButton = ({ icon, label, onPress }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <Pressable
      style={[s.button, hovered && s.whiteBorder]}
      onPress={onPress}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
    >
      {icon ? <Icon name={icon} size={20} style={[s.icon, hovered && s.whiteText]} /> : null}
      <Text style={[s.buttonText, hovered && s.whiteText]}>{label}</Text>
    </Pressable>
  );
};

export const ProjectDetail = ({ project, onBack, onEdit }) => {
  const router = useRouter();
  const isPhone = useIsPhone();
  const dates = dateRange(project);
  const paragraphs = (project.description || '').split(/\n\s*\n/).filter(p => p.trim());
  const updates = [...(project.updates || [])].sort((a, b) =>
    String(b.date).localeCompare(String(a.date))
  );

  // Links starting with '/' are pages of this site, the others open in a new tab
  const openLink = url => {
    if (url.startsWith('/')) router.navigate(url);
    else Linking.openURL(url);
  };

  return (
    <ScrollView contentContainerStyle={s.detail}>
      <Head>
        <title>{project.title + ' · Rhino'}</title>
        {project.summary ? <meta name="description" content={project.summary} /> : null}
      </Head>
      <View style={s.rowBetween}>
        <HoverButton icon="arrow-back" label="Back" onPress={onBack} />
        {onEdit ? <HoverButton icon="edit" label="Edit" onPress={onEdit} /> : null}
      </View>

      <View style={s.rowWrap}>
        <Text style={[s.detailTitle, isPhone && s.detailTitlePhone]}>{project.title}</Text>
        <StatusBadge status={project.status} />
      </View>
      {dates ? <Text style={s.dateText}>{dates}</Text> : null}
      {project.summary ? <Text style={s.summaryText}>{project.summary}</Text> : null}

      {(project.languages || []).length > 0 ? (
        <View style={s.rowWrap}>
          {project.languages.map(language => (
            <LanguagePressable key={language} languageName={language} small />
          ))}
        </View>
      ) : null}

      {(project.images || []).length > 0 ? (
        <ScrollView horizontal style={s.gallery}>
          {project.images.map(image => (
            <Image
              key={image}
              source={{ uri: image }}
              style={[s.galleryImage, isPhone && s.galleryImagePhone]}
              resizeMode="contain"
            />
          ))}
        </ScrollView>
      ) : null}

      {paragraphs.map((paragraph, index) => (
        <Text key={index} style={s.bodyText}>
          {paragraph}
        </Text>
      ))}

      {(project.links || []).length > 0 ? (
        <>
          <Text style={s.sectionTitle}>LINKS</Text>
          <View style={s.rowWrap}>
            {project.links.map(link => (
              <HoverButton
                key={link.url}
                icon={link.url.startsWith('/') ? 'sports-esports' : 'open-in-new'}
                label={link.label}
                onPress={() => openLink(link.url)}
              />
            ))}
          </View>
        </>
      ) : null}

      {updates.length > 0 ? (
        <>
          <Text style={s.sectionTitle}>UPDATES</Text>
          {updates.map((update, index) => (
            <View key={index} style={s.update}>
              <Text style={s.dateText}>{formatDate(update.date)}</Text>
              {update.title ? <Text style={s.updateTitle}>{update.title}</Text> : null}
              {update.text ? <Text style={s.bodyText}>{update.text}</Text> : null}
            </View>
          ))}
        </>
      ) : null}
    </ScrollView>
  );
};

export { HoverButton };
