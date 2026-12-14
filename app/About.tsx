import Head from 'expo-router/head';
import About from '../Components/About/About';

export default function AboutScreen() {
  return (
    <>
      <Head>
        <title>About · Rhino</title>
      </Head>
      <About />
    </>
  );
}
