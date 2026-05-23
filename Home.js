import { StyleSheet, Text, View } from 'react-native';

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Página Home</Text>
      <Text style={styles.subtitulo}>Bem-vindo(a)</Text>
      <Text style={styles.label}>COMPONENTE</Text>
      <Text style={styles.destaque}>Tab Navigation</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e8eaf6',
  },
  titulo: { fontSize: 28, fontWeight: 'bold', color: '#1a237e' },
  subtitulo: { fontSize: 16, color: '#555', marginTop: 8 },
  label: { fontSize: 12, color: '#888', marginTop: 24, letterSpacing: 2 },
  destaque: { fontSize: 22, fontWeight: 'bold', color: '#1565c0' },
});