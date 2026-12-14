import { View, Text, Platform, Pressable, Image } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Linking } from 'react-native';
import React, { useState } from 'react';
import Icon from '@expo/vector-icons/MaterialIcons';

import { s } from './SocialsScreen.Style';
import NavBar from '../Shared/NavBar';
import useIsPhone from '../Shared/useIsPhone';

//images
import instagramLogo from '../../assets/Socials/instagramLogo.png';
import emailLogo from '../../assets/Socials/emailLogo.png';
import githubLogo from '../../assets/Socials/githubLogo.png';

export default function Socials() {
  const navigation = useNavigation();
  useFonts({
    pixelFont: require('../../assets/fonts/Tiny5-Regular.ttf'),
  });

  const isWeb = Platform.OS === 'web';
  const isPhone = useIsPhone();
  const compact = !isWeb || isPhone; // phone layout
  const cardText = compact ? [s.cardText, s.cardTextPhone] : s.cardText;

  const [instagramUrl, setCurrentInstagramUrl] = useState(null);
  const [githubUrl, setCurrentGithubUrl] = useState(null);

  const [instagramCopyBtn, setInstagramCopyBtn] = useState(null);
  const [githubCopyBtn, setGithubCopyBtn] = useState(null);
  const [emailCopyBtn, setEmailCopyBtn] = useState(null);

  const goToUrl = async url => {
    const supported = await Linking.canOpenURL(url);

    if (supported) {
      await Linking.openURL(url);
    } else {
      console.log("Don't know how to open URL: " + url);
    }
  };

  const handleCopy = async textToCopy => {
    console.log('Copy function called with:', textToCopy);
    try {
      await Clipboard.setStringAsync(textToCopy);
      console.log('Text copied successfully');
    } catch (error) {
      console.error('Failed to copy text: ', error);
    }
  };

  return (
    <SafeAreaView style={s.mainContainer}>
      <NavBar current="/Socials" />
      <View style={s.pageContent}>
        <View style={compact ? [s.card, s.cardPhone] : s.card}>
          <View style={s.backgroundImage}>
            <Image
              source={instagramLogo}
              style={compact ? s.logoPhone : null}
              resizeMode="contain"
            />
          </View>

          <View style={s.textContainer}>
            <Text style={cardText}>Instagram</Text>
            <View style={s.linkRow}>
              <Pressable
                onPress={() =>
                  goToUrl('https://www.instagram.com/rhainds.dev/')
                }
                onHoverIn={() => setCurrentInstagramUrl(true)}
                onHoverOut={() => setCurrentInstagramUrl(null)}
              >
                <Text
                  style={
                    instagramUrl
                      ? [
                          cardText,
                          s.whiteText,
                          { textDecorationLine: 'underline' },
                        ]
                      : cardText
                  }
                >
                  {'@'}rhainds.dev
                </Text>
              </Pressable>
              <Pressable
                style={{ justifyContent: 'center' }}
                onPress={() =>
                  handleCopy('https://www.instagram.com/rhainds.dev/')
                }
                onHoverIn={() => setInstagramCopyBtn(true)}
                onHoverOut={() => setInstagramCopyBtn(null)}
              >
                <Icon
                  name="content-copy"
                  size={24}
                  style={
                    instagramCopyBtn ? [s.icon, { color: 'white' }] : s.icon
                  }
                />
              </Pressable>
            </View>
          </View>
        </View>
        <View style={compact ? [s.card, s.cardPhone] : s.card}>
          <View style={[s.textContainer, { alignItems: 'flex-end' }]}>
            <Text style={cardText}>Github</Text>
            <View style={s.linkRow}>
              <Pressable
                style={{ justifyContent: 'center' }}
                onPress={() => handleCopy('https://github.com/Rhainds04')}
                onHoverIn={() => setGithubCopyBtn(true)}
                onHoverOut={() => setGithubCopyBtn(null)}
              >
                <Icon
                  name="content-copy"
                  size={24}
                  style={githubCopyBtn ? [s.icon, { color: 'white' }] : s.icon}
                />
              </Pressable>
              <Pressable
                onPress={() => goToUrl('https://github.com/Rhainds04')}
                onHoverIn={() => setCurrentGithubUrl(true)}
                onHoverOut={() => setCurrentGithubUrl(null)}
              >
                <Text
                  style={
                    githubUrl
                      ? [
                          cardText,
                          s.whiteText,
                          { textDecorationLine: 'underline' },
                        ]
                      : cardText
                  }
                >
                  Rhainds04
                </Text>
              </Pressable>
            </View>
          </View>
          <View style={s.backgroundImage}>
            <Image
              source={githubLogo}
              style={compact ? s.logoPhone : null}
              resizeMode="contain"
            />
          </View>
        </View>
        <View style={compact ? [s.card, s.cardPhone] : s.card}>
          <View style={s.backgroundImage}>
            <Image
              source={emailLogo}
              style={compact ? s.logoPhone : null}
              resizeMode="contain"
            />
          </View>
          <View style={s.textContainer}>
            <Text style={cardText}>Email</Text>
            <View style={s.linkRow}>
              <Text style={cardText}>emilerhainds@gmail.com</Text>
              <Pressable
                style={{ justifyContent: 'center' }}
                onPress={() => handleCopy('emilerhainds@gmail.com')}
                onHoverIn={() => setEmailCopyBtn(true)}
                onHoverOut={() => setEmailCopyBtn(null)}
              >
                <Icon
                  name="content-copy"
                  size={24}
                  style={emailCopyBtn ? [s.icon, { color: 'white' }] : s.icon}
                />
              </Pressable>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
