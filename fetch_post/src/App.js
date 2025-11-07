import React from "react";

export default function App() {

  // Função assíncrona para adicionar usuário
  const addUser = async () => {
    try {
      const response = await fetch("http://localhost:3000/users", {
        method: "POST", // método POST
        headers: { "Content-Type": "application/json" }, // cabeçalho JSON
        body: JSON.stringify({ name: "João", email: "joao@gmail.com" }) // corpo da requisição
      });

      const data = await response.json(); // recebe o usuário com ID
      console.log("Usuário criado:", data); // exibe dados no console
    } catch (error) {
      console.error("Erro ao adicionar usuário:", error); // trata erro
    }
  };

  return (
    <div className="App">
      <h2>Adicionar Usuário</h2>
      <button onClick={addUser}>Inserir</button>
    </div>
  );
}
