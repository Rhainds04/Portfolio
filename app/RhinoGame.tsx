import Head from 'expo-router/head';
import RhinoGame from '../Components/RhinoGame/RhinoGame';

export default function rhinoGameScreen() {
  return (
    <>
      <Head>
        <title>Rhino Game · Rhino</title>
      </Head>
      <RhinoGame />
    </>
  );
}
