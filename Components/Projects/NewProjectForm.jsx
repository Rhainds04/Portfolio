import { View, Text, TextInput, Pressable, ScrollView, Platform } from 'react-native';
import React, { useMemo, useState } from 'react';
import * as Clipboard from 'expo-clipboard';
import Icon from '@expo/vector-icons/MaterialIcons';
import { s } from './ProjectsScreen.Style';
import { LanguagePressable } from './LanguagePressable';
import { HoverButton } from './ProjectDetail';
import { STATUSES, LANGUAGES, slugify } from './projectUtils';

// Post generator: only shown while you run the site on your PC.
// It doesn't save anything by itself: it builds the .json file you put in data/projects/.

// Today's date in your time zone, as YYYY-MM-DD
const today = () => {
  const d = new Date();
  const pad = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

const emptyProject = {
  id: '',
  title: '',
  summary: '',
  description: '',
  status: 'in-progress',
  languages: [],
  startDate: '',
  endDate: '',
  links: [],
  images: [],
  updates: [],
};

const Field = ({ label, ...props }) => (
  <View style={s.field}>
    <Text style={s.formLabel}>{label}</Text>
    <TextInput placeholderTextColor="#1f7a0b" style={s.formField} {...props} />
  </View>
);

const RemoveButton = ({ onPress }) => (
  <Pressable onPress={onPress} style={s.removeBtn}>
    <Icon name="close" size={20} style={s.icon} />
  </Pressable>
);

export const NewProjectForm = ({ initial, onClose }) => {
  const [form, setForm] = useState(() => ({
    ...emptyProject,
    ...(initial || {}),
    startDate: (initial && initial.startDate) || '',
    endDate: (initial && initial.endDate) || '',
    // show image paths as just the file name
    images: ((initial && initial.images) || []).map(path => path.split('/').pop()),
  }));
  const [idEdited, setIdEdited] = useState(!!initial);
  const [copied, setCopied] = useState(false);

  const set = (field, value) => setForm(previous => ({ ...previous, [field]: value }));

  const setTitle = title => {
    setForm(previous => ({ ...previous, title, id: idEdited ? previous.id : slugify(title) }));
  };

  const toggleLanguage = language =>
    set(
      'languages',
      form.languages.includes(language)
        ? form.languages.filter(l => l !== language)
        : [...form.languages, language]
    );

  // Lists of objects (links, updates, images)
  const updateItem = (field, index, value) =>
    set(field, form[field].map((item, i) => (i === index ? value : item)));
  const removeItem = (field, index) => set(field, form[field].filter((_, i) => i !== index));

  const project = useMemo(
    () => ({
      id: form.id,
      title: form.title.trim(),
      summary: form.summary.trim(),
      description: form.description.trim(),
      status: form.status,
      languages: form.languages,
      startDate: form.startDate.trim() || null,
      endDate: form.endDate.trim() || null,
      links: form.links.filter(link => link.url.trim()),
      images: form.images
        .map(name => name.trim())
        .filter(Boolean)
        .map(name =>
          name.startsWith('/') || name.startsWith('http') ? name : `/projects/${form.id}/${name}`
        ),
      updates: form.updates.filter(update => update.title.trim() || update.text.trim()),
    }),
    [form]
  );

  const json = JSON.stringify(project, null, 2) + '\n';
  const fileName = `${form.id || 'project'}.json`;
  const isNew = !initial;

  const copy = async () => {
    await Clipboard.setStringAsync(json);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const download = () => {
    if (Platform.OS !== 'web') return;
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <ScrollView contentContainerStyle={s.detail}>
      <View style={s.rowBetween}>
        <Text style={s.detailTitle}>{isNew ? 'NEW PROJECT' : 'EDIT ' + initial.title}</Text>
        <HoverButton icon="close" label="Close" onPress={onClose} />
      </View>
      <Text style={s.hintText}>
        Only visible on your PC. Fill this in, then save the file below in data/projects/.
      </Text>

      <View style={s.formColumns}>
        <View style={s.formColumn}>
          <Field label="TITLE" value={form.title} onChangeText={setTitle} placeholder="My cool project" />
          <Field
            label="ID (FILE NAME)"
            value={form.id}
            onChangeText={text => {
              setIdEdited(true);
              set('id', slugify(text));
            }}
            placeholder="my-cool-project"
          />
          <Field
            label="SUMMARY"
            value={form.summary}
            onChangeText={text => set('summary', text)}
            placeholder="One sentence for the project list"
          />
          <Field
            label="DESCRIPTION"
            value={form.description}
            onChangeText={text => set('description', text)}
            placeholder="Leave an empty line between paragraphs"
            multiline
            numberOfLines={8}
          />
        </View>

        <View style={s.formColumn}>
          <Text style={s.formLabel}>STATUS</Text>
          <View style={s.rowWrap}>
            {STATUSES.map(status => (
              <LanguagePressable
                key={status.id}
                languageName={status.label}
                selected={form.status === status.id}
                onPress={() => set('status', status.id)}
              />
            ))}
          </View>
          <View style={s.rowWrap}>
            <View style={s.flex1}>
              <Field
                label="START"
                value={form.startDate}
                onChangeText={text => set('startDate', text)}
                placeholder="YYYY-MM-DD"
              />
            </View>
            <View style={s.flex1}>
              <Field
                label="END"
                value={form.endDate}
                onChangeText={text => set('endDate', text)}
                placeholder="YYYY-MM-DD"
              />
            </View>
          </View>
          <Text style={s.formLabel}>LANGUAGES</Text>
          <View style={s.rowWrap}>
            {LANGUAGES.map(language => (
              <LanguagePressable
                key={language}
                languageName={language}
                selected={form.languages.includes(language)}
                onPress={() => toggleLanguage(language)}
                small
              />
            ))}
          </View>
        </View>
      </View>

      <Text style={s.formLabel}>IMAGES</Text>
      <Text style={s.hintText}>
        Put the files in public/projects/{form.id || '<id>'}/ and write their names here. The
        first one is the cover.
      </Text>
      {form.images.map((name, index) => (
        <View key={index} style={s.row}>
          <TextInput
            style={[s.formField, s.flex1]}
            value={name}
            onChangeText={text => updateItem('images', index, text)}
            placeholder="cover.png"
            placeholderTextColor="#1f7a0b"
          />
          <RemoveButton onPress={() => removeItem('images', index)} />
        </View>
      ))}
      <View style={s.row}>
        <HoverButton icon="add" label="Add image" onPress={() => set('images', [...form.images, ''])} />
      </View>

      <Text style={s.formLabel}>LINKS</Text>
      {form.links.map((link, index) => (
        <View key={index} style={s.row}>
          <TextInput
            style={[s.formField, s.flex1]}
            value={link.label}
            onChangeText={text => updateItem('links', index, { ...link, label: text })}
            placeholder="GitHub"
            placeholderTextColor="#1f7a0b"
          />
          <TextInput
            style={[s.formField, s.flex3]}
            value={link.url}
            onChangeText={text => updateItem('links', index, { ...link, url: text })}
            placeholder="https://..."
            placeholderTextColor="#1f7a0b"
          />
          <RemoveButton onPress={() => removeItem('links', index)} />
        </View>
      ))}
      <View style={s.row}>
        <HoverButton
          icon="add"
          label="Add link"
          onPress={() => set('links', [...form.links, { label: '', url: '' }])}
        />
      </View>

      <Text style={s.formLabel}>UPDATES</Text>
      {form.updates.map((update, index) => (
        <View key={index} style={s.updateForm}>
          <View style={s.row}>
            <TextInput
              style={[s.formField, s.flex1]}
              value={update.date}
              onChangeText={text => updateItem('updates', index, { ...update, date: text })}
              placeholder="YYYY-MM-DD"
              placeholderTextColor="#1f7a0b"
            />
            <TextInput
              style={[s.formField, s.flex3]}
              value={update.title}
              onChangeText={text => updateItem('updates', index, { ...update, title: text })}
              placeholder="What happened?"
              placeholderTextColor="#1f7a0b"
            />
            <RemoveButton onPress={() => removeItem('updates', index)} />
          </View>
          <TextInput
            style={s.formField}
            value={update.text}
            onChangeText={text => updateItem('updates', index, { ...update, text })}
            placeholder="Details..."
            placeholderTextColor="#1f7a0b"
            multiline
            numberOfLines={3}
          />
        </View>
      ))}
      <View style={s.row}>
        <HoverButton
          icon="add"
          label="Add update"
          onPress={() =>
            set('updates', [...form.updates, { date: today(), title: '', text: '' }])
          }
        />
      </View>

      <Text style={s.sectionTitle}>YOUR FILE: data/projects/{fileName}</Text>
      {isNew ? (
        <Text style={s.hintText}>
          Then add this line in data/projects/index.js: require('./{fileName}'),
        </Text>
      ) : (
        <Text style={s.hintText}>Replace the old file with this one.</Text>
      )}
      <View style={s.row}>
        <HoverButton icon="content-copy" label={copied ? 'Copied!' : 'Copy'} onPress={copy} />
        {Platform.OS === 'web' ? (
          <HoverButton icon="download" label="Download" onPress={download} />
        ) : null}
      </View>
      <Text style={s.codePreview} selectable>
        {json}
      </Text>
    </ScrollView>
  );
};
