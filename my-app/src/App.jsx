import { useEffect, useState } from 'react'
import Produtos from './components/Produto'

const API_URL = "https://crudcrud.com/api/9c74faa386864bcbaf4e9f9299c96de4/produtos"

function App() {

  const [infoProdutos, setInfoProdutos] = useState([]);
  const [novoProduto, setNovoProduto] = useState('');
  const [descricaoProduto, setNovaDescricao] = useState('');
  const [precoProduto, setNovoPreco] = useState('');

  useEffect(()=>{
    fetch(API_URL)
    .then(res => res.json())
    .then(dados => setInfoProdutos(dados))
    .catch(error => console.error("Erro ao buscar produto: ", error))
  },[])

  const handleSubmit = (e) => {
    e.preventDefault();

    if(novoProduto.trim() === '') return;

    const novo = {
      
      nome: novoProduto.trim(),
      descricao: descricaoProduto.trim(),
      preco: precoProduto.trim()
      
    }
    fetch(API_URL, {
      method: 'POST',
      headers: {'Content-type': 'application/json'},
      body: JSON.stringify(novo)
    })
    .then(res => res.json())
    .then(produtoCriado => {
      setInfoProdutos([...infoProdutos, produtoCriado]);
      setNovoProduto('');
      setNovaDescricao('');
      setNovoPreco('');
    })
    .catch(error => console.error("Erro ao buscar produto: ", error))

    
    

  }

  return (
      <main>
        <h1>Catálogo de Produtos</h1>
        <form onSubmit={handleSubmit}>
          <input type='text' placeholder='Digite um novo Produto' value={novoProduto} onChange={(e) => setNovoProduto(e.target.value)}/>
          <input type='text' placeholder='Digite a Descrição' value={descricaoProduto} onChange={(e) => setNovaDescricao(e.target.value)}/>
          <input type='text' placeholder='Digite o Preço' value={precoProduto} onChange={(e) => setNovoPreco(e.target.value)}/>
          <button type='submit'>Adicionar</button>
        </form>
        <ul>
          {infoProdutos.map(produto => <Produtos key={produto._id} nome={produto.nome} preco={produto.preco} descricao={produto.descricao}></Produtos>)}
        </ul>
      </main>
  )
}

export default App
