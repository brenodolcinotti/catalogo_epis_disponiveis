import React, { useState, useEffect} from 'react';
import { StyleSheet, Text, View, ScrollView, ActivityIndicator, Image } from 'react-native';
import { SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [estoqueAgrupado, setEstoqueAgrupado] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      const dados = [
        {
          nome: 'Capacete de Segurança',
          descricao: 'Um capacete rígido tradicional de proteção, comumente utilizado na construção civil e indústrias para proteger a cabeça contra impactos',
          imagem: 'https://soluwan.com.br/wp-content/uploads/2021/09/CAPACETE-DE-SEGURANCA-AMARELO-PRO-SAFETY-1.png'
        },
        {
          nome: 'Luvas de Malha',
          descricao: 'Um par de luvas com o dorso em malha e a área das palmas e dedos revestida por um material rígido para garantir melhor aderência e proteção contra agentes mecânicos.',
          imagem: 'https://www.dutramaquinas.com.br/shared/img/produto/alta/336978_luva_de_malha_pigmentada_tricotada.webp'
        },
        {
          nome: 'Protetor Auricular de Inserção',
          descricao: 'Dois pequenos plugues auriculares, interligados por um cordão.',
          imagem: 'https://d3bhvz7al37iy6.cloudfront.net/Custom/Content/Products/10/65/1065294_protetor-auricular-3m-pomp-plus-de-silicone-cordao-de-poliester-laranja-ca-5745_l1_638072149618640069.webp'
        },
        {
          nome: 'Luvas de Raspa/Couro',
          descricao: 'Um par de luvas grossas. O material e o formato são característicos de luvas de raspa de couro, muito utilizadas para proteção contra agentes abrasivos, escoriantes e em serviços de solda.',
          imagem: 'https://66785.cdn.simplo7.net/static/66785/sku/epi-luva-de-raspa-cano-longo--p-1632861775626.jpg'
        },
        {
          nome: 'Fita Jugular',
          descricao: 'Uma tira ajustável montada. Este acessório é acoplado aos capacetes de segurança e passa por baixo do queixo do usuário para evitar que o capacete caia.',
          imagem: 'https://images.tcdn.com.br/img/img_prod/625353/10_unidades_fita_jugular_para_capacetes_de_seguranca_11645_1_972a41b49dece1064c630427ec485763.jpg'
        },
        {
          nome: 'Luvas de Proteção Robustas/Térmicas',
          descricao: 'Um par de luvas escuras de material espesso, com punhos alongados que apresentam faixas horizontais roxas. O design sugere proteção para trabalhos pesados ou isolamento térmico.',
          imagem: 'https://images.tcdn.com.br/img/img_prod/914998/luva_termica_nylon_impermeavel_frio_extremo_antiderrapante_masculina_ck816m_asatex_197_2_e1760c0947989b26d4eb6c8549b0aafb.jpg'
        },
      ];
      setEstoqueAgrupado(dados);
      setLoading(false);
    }, 2000);
  }, []);
  
  return (
    <SafeAreaProvider>
      <SafeAreaView style = {styles.container}>
        
          <Text style={styles.titulo}>Catálogo de EPIs Disponíveis</Text>

          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#e30613" />
              <Text>Sincronizando com Servidor...</Text>
            </View>
          ) : (
            <ScrollView>
              {estoqueAgrupado.map((item, index) => (
                <View key={index} style={styles.cardImage}>

                  <Image source={{ uri: item.imagem }} style={styles.imagem} />

                  <View style={styles.card}>
                    <Text style={styles.nome}>{item.nome}</Text>
                    <Text style={styles.descricao}>{item.descricao}</Text>
                  </View>
                
                 </View>
                ))}
              </ScrollView>
            )}
        
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    padding: 10,
  },

  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 15,
    color: '#333',
  },

  loadingContainer: {
    alignItems: 'center',
    marginTop: 30,
  },

  // container do card inteiro (imagem + texto)
  cardImage: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',

    // sombra (Android + iOS)
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },

  // imagem do lado esquerdo
  imagem: {
    width: 65,
    height: 65,
    marginRight: 12,
    resizeMode: 'contain',
  },

  // container do texto
  card: {
    flex: 1,
  },

  nome: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },

  descricao: {
    fontSize: 13,
    color: '#777',
  },
});
