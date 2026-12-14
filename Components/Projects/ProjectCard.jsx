import { View, Text, Pressable, Image } from 'react-native';
import React, { useState } from 'react';
import Icon from '@expo/vector-icons/MaterialIcons';
import { s } from './ProjectsScreen.Style';
import { StatusBadge } from './StatusBadge';
import { LanguagePressable } from './LanguagePressable';
import { dateRange } from './projectUtils';
import useIsPhone from '../Shared/useIsPhone';

export const ProjectCard = ({ project, onPress }) => {
  const [hovered, setHovered] = useState(false);
  const isPhone = useIsPhone();
  const cover = project.images && project.images[0];
  const dates = dateRange(project);

  return (
    <Pressable
      style={[s.card, isPhone && s.cardPhone, hovered && s.whiteBorder]}
      onPress={onPress}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
    >
      {cover ? (
        <Image
          source={{ uri: cover }}
          style={[s.cardImage, isPhone && s.cardImagePhone]}
          resizeMode="cover"
        />
      ) : (
        <View style={[s.cardImage, isPhone && s.cardImagePhone, s.cardImageEmpty]}>
          <Icon name="memory" size={40} style={s.icon} />
        </View>
      )}
      <View style={s.cardBody}>
        <View style={s.rowWrap}>
          <Text style={[s.cardTitle, hovered && s.whiteText]}>{project.title}</Text>
          <StatusBadge status={project.status} />
        </View>
        {dates ? <Text style={s.dateText}>{dates}</Text> : null}
        {project.summary ? (
          <Text style={s.bodyText} numberOfLines={2}>
            {project.summary}
          </Text>
        ) : null}
        <View style={s.rowWrap}>
          {(project.languages || []).map(language => (
            <LanguagePressable key={language} languageName={language} small />
          ))}
        </View>
      </View>
    </Pressable>
  );
};
