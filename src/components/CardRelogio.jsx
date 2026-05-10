import React from 'react';

function CardRelogio({ nome, preco, imagem, aoAdicionar }) {
  return (
    <article className="cartao_relogios">
      <img src={imagem} alt={nome} />
      <h2>{nome}</h2>
      <p className="relogio-preco">R$ {preco.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
      <button 
        className="botao-comprar" 
        onClick={() => aoAdicionar(nome, preco)}
      >
        Adicionar ao Carrinho
      </button>
    </article>
  );
}

export default CardRelogio;