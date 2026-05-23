import { useState } from 'react';
import { Linking, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Contato() {
  const [nome, setNome] = useState('');
  const [mensagem, setMensagem] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Entre em Contato</Text>
      <View style={styles.card}>
        <Text style={styles.subtitulo}>Informações de Contato</Text>
        <Text style={styles.info}>Celular: (41) 99999-9999</Text>
        <Text style={styles.info}>Email: professor@email.com</Text>
        <Text style={styles.link} onPress={() => Linking.openURL('https://linkedin.com/in/professor')}>
          LinkedIn: linkedin.com/in/professor
        </Text>
        <Text style={styles.info}>Instagram: @professor.dev</Text>
        <Text style={styles.info}>Curitiba - PR</Text>
      </View>
      <Text style={styles.subtitulo}>Enviar Mensagem</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu nome"
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        style={[styles.input, styles.textarea]}
        placeholder="Digite sua mensagem"
        value={mensagem}
        onChangeText={setMensagem}
        multiline
      />
      <TouchableOpacity style={styles.botao}>
        <Text style={styles.botaoTexto}>Enviar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  titulo: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 12 },
  subtitulo: { fontSize: 16, fontWeight: 'bold', marginBottom: 8, marginTop: 12 },
  card: { backgroundColor: '#f5f5f5', padding: 12, borderRadius: 8, marginBottom: 16 },
  info: { fontSize: 13, color: '#333', marginBottom: 4 },
  link: { fontSize: 13, color: '#1565c0', marginBottom: 4 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 10, marginBottom: 10 },
  textarea: { height: 80, textAlignVertical: 'top' },
  botao: { backgroundColor: '#1565c0', padding: 14, borderRadius: 8, alignItems: 'center' },
  botaoTexto: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});