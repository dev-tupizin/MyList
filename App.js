import {useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList
} from 'react-native';

export default function App(){
  //=====================================================
  //1.ESTADOS (A memoria do nosso App)

  //Guarda o que o usuario está digitando no input agora
  const[novaTarefa, setNovaTarefa] = useState('');


//Guarda a nossa lista completa de tarefas(começa vazia)
  const[listaTarefas, setListaTrefas] = useState([]);
}

//=====================================================
//2. FUNÇÕES DE MANIPULAÇÃO (A Lógica)
//====================================================

//Função para ADICIONAR(Usando o SPREAD Operator)
const adicionarTarefa = () => {

  //Evita adicionar tarefa vazia
  if(novaTarefa.trim() === '') return;

  //Cria um objeto para a nova tarefa com um ID único
  //Dica: Usamos o Date.now() para gerar um númaro único baseado no tempo
  const tarefaObjeto = {
    id: String(Date.now()),
    texto: novaTarefa
  };

  //A MÁGICA DA IMUTABILIDADE AQUI!
  //  Pegamos tudo que já tinha na lista(...listaTarefas) e jogamos o novo item no final
  setListaTrefas([...listaTarefas, tarefaObjeto]);

  //Limpa o input para o usuario digitar a próxima
  setNovaTarefa('');
};

//Função para REMOVER(Usando o Filter)
const removerTarefa = (idParaRemover) => {
  //O filter atua como um "segurança de balada"
  //Ele cria uma nova lista deixando passar APENAS quem tem o ID diferente do que queremos apagar
  const listaFiltrada = listaTarefas.filter(item => item.id !== idParaRemover);

  //Atualizamos o estado com essa nova lista
  setListaTrefas(listaFiltrada);
};

//=====================================================
//3. O VISUAL (Renderização)
//====================================================

return (
  <View style={StyleSheet.container}>
    <Text style={style.titulo}>Minhas Tarefas</Text>

    {/*ÁREA DE INPUT E BOTÃO DE ADICIONAR*/}
      <View style={StyleSheet.inputContainer}>
        <TextInput
        Style={StyleSheet.input}
        placeholder='O qye vanis fazer hoje?'
        value={novaTarefa}
        onChangeText={setNovaTarefa}
        />
        <TouchableOpacity style={StyleSheet.botaoAdicionar} onPress={adicionarTarefa}>
          <Text style={StyleSheet.textoBotaoAdicionar}>+</Text>
        </TouchableOpacity>
      </View>

      {/*A ESTRELA DA AULA: FLATLIST*/}
      <FlatList

      //1. data: De onde vem as informações? (Nosso estado)
      data={listaTarefas}

      //2. keyExtractor: Como diferencio um item do outro? (Pelo ID)
      keyExtractor={(item) => item.id}

      //3. renderItem: Como desenho cada linha na tela?
      renderItem={({item}) => (
        <View style={StyleSheet.itemLista}>
          <Text style={StyleSheet.textoItem}>{item.texto}</Text>

          {/*Botão de excluir especifico para esta linha*/}
          <TouchableOpacity
          style={StyleSheet.botaoRemover}
          onPress={() => removerTarefa(item.id)}
          >
            <Text stle={StyleSheet.textoBotaoRemover}>x</Text>
          </TouchableOpacity>
        </View>
      )}

      //BÔNUS UX: O que mostrar quando a lista estiver vazia?
      ListEmptyComponent={() => (
        <Text style={StyleSheet.textoVazio}>
          Nenhuma tarefa por aqui. Você esá livre!🏖️
        </Text>
      )}
      />
  </View>
);

//=====================================================
//4. ESTILOS (O CSS do React Native)
//====================================================

const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    margingBottom: 20,
  },

  input: {
    flex: 1,
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd'
  },

  botaoAdicionar: {
    width: 50,
    height: 50,
    backgroundColor: '#d80000',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },

  textoBotaoAdicionar: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },

  itemLista: {
    flexDirection: 'row',
    backgroundColor:'#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 2, //Sombra no Android
    shadowColor: '#000', //Sobre no IOS
    shadowOpacity: 0.1,
    shadowOffset: {width: 0, height: 2},
  },

  botaoRemover: {
    backgroundColor: '#ff3B30',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center'
  },

  textoBotaoRemover: {
    color: '#fff',
    fontWeight: 'bold',
  },
  textoVazio: {
    textAlign: 'center',
    color: '#888',
    fontSize: 16,
    marginTop: 30,
  },
});

//fim