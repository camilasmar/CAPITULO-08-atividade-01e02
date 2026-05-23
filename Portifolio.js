import { SectionList, StyleSheet, Text, View } from 'react-native';

const dados = [
  {
    title: 'Acadêmicos',
    data: [
      { curso: 'Engenharia Eletrônica', inst: 'UTFPR (Graduação)', data: '10/03/2000' },
      { curso: 'Administração de TI', inst: 'FAE Business School', data: '30/04/2005' },
      { curso: 'Educação e Novas Tecnologias', inst: 'UNINTER (Mestrado)', data: '11/06/2016' },
    ],
  },
  {
    title: 'Projetos Web',
    data: [
      { curso: 'Site Portfólio', inst: 'Projeto Pessoal', data: '2023' },
      { curso: 'E-commerce', inst: 'Freelancer', data: '2024' },
    ],
  },
];

export default function Portfolio() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Meu Portfólio</Text>
      <SectionList
        sections={dados}
        keyExtractor={(item, index) => index.toString()}
        renderSectionHeader={({ section }) => (
          <Text style={styles.secao}>{section.title}</Text>
        )}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.curso}>{item.curso}</Text>
            <Text style={styles.info}>- {item.inst}</Text>
            <Text style={styles.info}>- {item.data}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  titulo: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 12 },
  secao: { fontSize: 16, fontWeight: 'bold', color: '#1565c0', marginTop: 12, marginBottom: 6 },
  card: { backgroundColor: '#f0f4ff', padding: 10, borderRadius: 8, marginBottom: 8 },
  curso: { fontWeight: 'bold', fontSize: 14 },
  info: { fontSize: 13, color: '#555' },
});