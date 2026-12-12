import { View, Text } from 'react-native';
import { s } from './ProjectsScreen.Style';
import { statusInfo } from './projectUtils';

export const StatusBadge = ({ status }) => {
  const info = statusInfo(status);
  return (
    <View style={[s.statusBadge, { borderColor: info.color }]}>
      <Text style={[s.statusText, { color: info.color }]}>{info.label}</Text>
    </View>
  );
};
