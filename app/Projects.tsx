import Head from 'expo-router/head';
import Projects from '../Components/Projects/Projects';

export default function ProjectsScreen() {
  return (
    <>
      <Head>
        <title>Projects · Rhino</title>
      </Head>
      <Projects />
    </>
  );
}
