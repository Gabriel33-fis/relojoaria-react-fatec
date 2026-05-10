import React, { useState } from 'react';

function FormContato() {
  // Estado para controlar os campos do formulário
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    mensagem: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validação simples (Atividade 4)
    if (!formData.nome || !formData.email || formData.mensagem.length < 10) {
      alert("Por favor, preencha todos os campos. A mensagem deve ter pelo menos 10 caracteres.");
      return;
    }

    alert(`Obrigado, ${formData.nome}! Sua mensagem foi enviada com sucesso.`);
    // Limpa o formulário após enviar
    setFormData({ nome: '', email: '', mensagem: '' });
  };

  return (
    <section id="contato" className="secao-contato">
      <h2 style={{ textAlign: 'center' }}>Contato</h2>
      
      <form onSubmit={handleSubmit}>
        {/* CAMPO NOME */}
        <div className="campo-grupo">
          <label htmlFor="nome">Nome:</label>
          <input 
            type="text" 
            id="nome" 
            value={formData.nome} 
            onChange={(e) => setFormData({...formData, nome: e.target.value})}
            placeholder="Seu nome completo"
          />
        </div>

        {/* CAMPO EMAIL (Adicionado) */}
        <div className="campo-grupo">
          <label htmlFor="email">E-mail:</label>
          <input 
            type="email" 
            id="email" 
            value={formData.email} 
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            placeholder="seu@email.com"
          />
        </div>

        {/* CAMPO MENSAGEM (Adicionado) */}
        <div className="campo-grupo">
          <label htmlFor="mensagem">Mensagem:</label>
          <textarea 
            id="mensagem" 
            rows="4" 
            value={formData.mensagem} 
            onChange={(e) => setFormData({...formData, mensagem: e.target.value})}
            placeholder="Como podemos ajudar?"
            style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
          ></textarea>
        </div>

        <button type="submit" className="botao-comprar" style={{ width: '100%', marginTop: '10px' }}>
          Enviar Mensagem
        </button>
      </form>
    </section>
  );
}

export default FormContato;