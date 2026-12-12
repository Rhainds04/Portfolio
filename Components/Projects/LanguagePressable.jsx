import { Pressable, Text } from 'react-native';
import React, { useState } from 'react';
import { s } from './ProjectsScreen.Style';

// A language "chip" that can be toggled on/off
export const LanguagePressable = ({ languageName, selected, onPress, small }) => {
  const [hovered, setHovered] = useState(false);
  const highlighted = selected || hovered;

  return (
    <Pressable
      style={[s.languageBtn, selected && s.languageBtnSelected, hovered && s.whiteBorder]}
      onPress={onPress}
      disabled={!onPress}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
    >
      <Text style={[s.chipText, small && s.chipTextSmall, highlighted && s.whiteText]}>
        {languageName}
      </Text>
    </Pressable>
  );
};
