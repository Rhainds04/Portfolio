import { View, Text, Pressable, TextInput, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { useFonts } from 'expo-font';
import Icon from '@expo/vector-icons/MaterialIcons';

import { s } from './ProjectsScreen.Style';
import NavBar from '../Shared/NavBar';
import useIsPhone from '../Shared/useIsPhone';
import allProjects from '../../data/projects';
import { NewProjectForm } from './NewProjectForm';
import { ProjectCard } from './ProjectCard';
import { ProjectDetail } from './ProjectDetail';
import { LanguagePressable } from './LanguagePressable';
import { STATUSES, matchesSearch, sortProjects } from './projectUtils';

// The "+" (post generator) and "Edit" only exist while running the site on your PC
// (dev mode, opened at localhost). Other devices on your Wi-Fi see the site like visitors.
const isLocalDev = () =>
  __DEV__ && ['localhost', '127.0.0.1'].includes(window.location.hostname);

export default function Projects() {
  useFonts({
    pixelFont: require('../../assets/fonts/Tiny5-Regular.ttf'),
  });

  const router = useRouter();
  const { id: idInUrl } = useLocalSearchParams();

  const [currentActionBtn, setCurrentActionBtn] = useState(null);
  const [search, setSearch] = useState('');
  const [filterOpened, setFilterOpened] = useState(false);
  const [statusFilter, setStatusFilter] = useState([]);
  const [languageFilter, setLanguageFilter] = useState([]);
  const [form, setForm] = useState(null); // null, { project: null } (new) or { project } (edit)
  const isPhone = useIsPhone();
  const [canEdit, setCanEdit] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setCanEdit(isLocalDev());
    setMounted(true);
  }, []);
  // The online page is pre-built as the list: open the project from the URL once
  // the page runs in the browser (otherwise React reports a mismatch, error #418)
  const selectedId = mounted ? idInUrl : undefined;

  const projects = useMemo(() => sortProjects(allProjects), []);
  const usedLanguages = useMemo(
    () => [...new Set(projects.flatMap(p => p.languages || []))].sort(),
    [projects]
  );

  const visibleProjects = projects.filter(
    p =>
      matchesSearch(p, search) &&
      (statusFilter.length === 0 || statusFilter.includes(p.status)) &&
      (languageFilter.length === 0 || (p.languages || []).some(l => languageFilter.includes(l)))
  );

  const selectedProject = projects.find(p => p.id === selectedId);
  const filterCount = statusFilter.length + languageFilter.length;

  const toggle = (list, setList, value) =>
    setList(list.includes(value) ? list.filter(v => v !== value) : [...list, value]);

  // The open project is in the URL (/Projects?id=rhino-game) so it can be shared
  const openProject = id => router.setParams({ id });
  const closeProject = () => router.setParams({ id: undefined });

  const actionBtnStyle = name => [s.actionBtn, currentActionBtn === name && s.whiteBorder];
  const actionIconStyle = name => [s.icon, currentActionBtn === name && s.whiteText];
  const hoverProps = name => ({
    onHoverIn: () => setCurrentActionBtn(name),
    onHoverOut: () => setCurrentActionBtn(null),
  });

  let content;
  if (form) {
    content = <NewProjectForm initial={form.project} onClose={() => setForm(null)} />;
  } else if (selectedProject) {
    content = (
      <ProjectDetail
        project={selectedProject}
        onBack={closeProject}
        onEdit={canEdit ? () => setForm({ project: selectedProject }) : undefined}
      />
    );
  } else {
    content = (
      <ScrollView contentContainerStyle={s.list}>
        {visibleProjects.map(project => (
          <ProjectCard key={project.id} project={project} onPress={() => openProject(project.id)} />
        ))}
        {visibleProjects.length === 0 ? (
          <Text style={s.emptyText}>No project matches your search.</Text>
        ) : null}
      </ScrollView>
    );
  }

  return (
    <SafeAreaView style={s.mainContainer}>
      <NavBar current="/Projects" />
      <View style={s.pageContent}>
        {!form && !selectedProject ? (
          <>
            <View style={[s.sideBarActions, isPhone && s.fullWidthPhone]}>
              <View style={[s.row, s.flex1]}>
                <TextInput
                  style={[s.searchBar, isPhone && s.searchBarPhone]}
                  value={search}
                  onChangeText={setSearch}
                  placeholder="Search..."
                  placeholderTextColor="#1f7a0b"
                />
                <Pressable style={actionBtnStyle('searchBtn')} {...hoverProps('searchBtn')}>
                  <Icon style={actionIconStyle('searchBtn')} name="search" size={24} />
                </Pressable>
                <Pressable
                  style={[actionBtnStyle('filterBtn'), filterOpened && s.whiteBorder]}
                  onPress={() => setFilterOpened(!filterOpened)}
                  {...hoverProps('filterBtn')}
                >
                  <Icon
                    style={[actionIconStyle('filterBtn'), filterOpened && s.whiteText]}
                    name="filter-list-alt"
                    size={24}
                  />
                  {filterCount > 0 ? <Text style={s.filterCount}>{filterCount}</Text> : null}
                </Pressable>
              </View>
              {canEdit ? (
                <Pressable
                  style={actionBtnStyle('addBtn')}
                  onPress={() => setForm({ project: null })}
                  {...hoverProps('addBtn')}
                >
                  <Icon style={actionIconStyle('addBtn')} name="add" size={24} />
                </Pressable>
              ) : null}
            </View>

            {filterOpened ? (
              <View style={[s.filterPanel, isPhone && s.fullWidthPhone]}>
                <View style={s.rowWrap}>
                  {STATUSES.map(status => (
                    <LanguagePressable
                      key={status.id}
                      languageName={status.label}
                      selected={statusFilter.includes(status.id)}
                      onPress={() => toggle(statusFilter, setStatusFilter, status.id)}
                      small
                    />
                  ))}
                </View>
                <View style={s.rowWrap}>
                  {usedLanguages.map(language => (
                    <LanguagePressable
                      key={language}
                      languageName={language}
                      selected={languageFilter.includes(language)}
                      onPress={() => toggle(languageFilter, setLanguageFilter, language)}
                      small
                    />
                  ))}
                  {filterCount > 0 ? (
                    <Pressable
                      onPress={() => {
                        setStatusFilter([]);
                        setLanguageFilter([]);
                      }}
                    >
                      <Text style={s.clearText}>clear</Text>
                    </Pressable>
                  ) : null}
                </View>
              </View>
            ) : null}
          </>
        ) : null}

        <View style={[s.mainContent, isPhone && s.fullWidthPhone]}>{content}</View>
      </View>
    </SafeAreaView>
  );
}
