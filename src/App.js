import React, { useState, useEffect } from 'react';
import './App.css';
import CardRelogio from './components/CardRelogio';
import FormContato from './components/FormContato';

function App() {
  // --- ESTADO DO CARRINHO ---
  const [carrinho, setCarrinho] = useState(() => {
    const salvo = localStorage.getItem('relojoaria_cart');
    return salvo ? JSON.parse(salvo) : [];
  });

  useEffect(() => {
    localStorage.setItem('relojoaria_cart', JSON.stringify(carrinho));
  }, [carrinho]);

  const adicionarAoCarrinho = (nome, preco) => {
    setCarrinho([...carrinho, { id: Date.now() + Math.random(), nome, preco }]);
  };

  const removerItem = (id) => {
    setCarrinho(carrinho.filter(item => item.id !== id));
  };

  const totalGeral = carrinho.reduce((acc, item) => acc + item.preco, 0);

  return (
    <div className="App">
      <header className="cabecalho-principal">
        <div className="logo"><img src="logo.png" alt="Hora Exata" width="120" /></div>
        <nav className="menu">
          <a href="#produtos">Relógios</a>
          <a href="#carrinho">Carrinho</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <main>
        <h1 className="titulo-pagina">COLEÇÃO EXCLUSIVA</h1>

        {/* VITRINE */}
        <section className="catalogo_de_relogios" id="produtos">
          <CardRelogio 
            nome="Casio GMA-P2126W" preco={699} imagem="GMA-P2126W-8A.png" 
            aoAdicionar={adicionarAoCarrinho} 
          />
          <CardRelogio 
            nome="Casio Retro F-91WG" preco={169} imagem="F-91WG-9.png" 
            aoAdicionar={adicionarAoCarrinho} 
          />
          <CardRelogio 
            nome="G-Shock GBD-200" preco={999} imagem="GBD-200-1A1.png" 
            aoAdicionar={adicionarAoCarrinho} 
          />
        </section>

        {/* CARRINHO DINÂMICO */}
        <section id="carrinho" className="secao-carrinho">
          <h2 style={{ textAlign: 'center' }}>🛒 Meu Carrinho</h2>
          <table id="tabela-carrinho">
            <thead>
              <tr style={{ backgroundColor: '#eee' }}>
                <th>Produto</th><th>Preço</th><th>Ação</th>
              </tr>
            </thead>
            <tbody>
              {carrinho.map(item => (
                <tr key={item.id}>
                  <td>{item.nome}</td>
                  <td>R$ {item.preco.toFixed(2).replace('.', ',')}</td>
                  <td>
                    <button className="btn-remover" onClick={() => removerItem(item.id)}>
                      Remover
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr style={{ fontWeight: 'bold', background: '#f9f9f9' }}>
                <td colSpan="2" align="right">Total Geral:</td>
                <td>R$ {totalGeral.toFixed(2).replace('.', ',')}</td>
              </tr>
            </tfoot>
          </table>
          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <button className="botao-comprar" style={{ background: '#27ae60', width: 'auto', padding: '15px 40px' }}>
              Finalizar Pedido
            </button>
          </div>
        </section>

        <FormContato />
      </main>

      <footer className="rodape-principal">
        <p>© 2026 Relojoaria Hora Certa - Gabriel Castão Graciano</p>
      </footer>
    </div>
  );
}

export default App;