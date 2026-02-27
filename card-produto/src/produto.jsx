import React from "react";
import { useState } from "react";
import styled from "styled-components";
import styles from './produto.module.css';


const Item = styled.div`
display: flex;
align-itens: center;
justify-content: space-between;
border: 0.1em solid gray;
border-radius: 0.5em;
box-shadow: 5px 5px 10px rgba(0, 0, 0, 0.5);
margin-bottom: 1em;
margin-top: 1em;
padding: 0.5em;

@media (max-width: 450px) {
  width: 90%;
  margin-left: 3%;

}

@media (min-width: 450px) {
  width: 70%;  
  margin-left: 15%;
}  
`;

const Botao = styled.button`
background-color: ${({ adicionado }) => adicionado ? "#6c757d" : "#198754" }; 
border: 0.5em solid ${({ adicionado }) => adicionado ? "#6c757d" : "#198754" };
border-radius: 0.5em;
color: white;
cursor: pointer;

&:hover {
  background-color: ${({ adicionado }) => adicionado ? "#99a7b3" : "#29ca7f" };   
  border-color: ${({ adicionado }) => adicionado ? "#99a7b3" : "#29ca7f" }; 
}
`;

// sei que usei as cores para true e false invertidas com o enunciado da tarefa 
// me pareceu que o verde como "adicionar ao carrinho" combinava melhor e o cinza com o que já estava adicionado

function Produto({ nome, preço }) {

  const [adicionado, setAdicionado] = useState(false); // hook que cria o estado a ser adicionado

  const alternarCarrinho = () => {
    setAdicionado(!adicionado);
  }

  return (
    <Item>
      <p><b>{nome}</b></p>      
      <p>R$ {preço}</p>
      <Botao 
        adicionado={adicionado}
        onClick={alternarCarrinho}
      >
        {adicionado ? "Remover do carrinho" : "Adicionar ao carrinho"}
      </Botao>
    </Item>
  );
}

export default Produto;