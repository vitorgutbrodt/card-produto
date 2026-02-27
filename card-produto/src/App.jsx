import React from "react";
import { useEffect, useState } from 'react'
import Produto from './produto.jsx'
import styled from "styled-components";
import styles from './App.module.css';

const Header = styled.header`
  background: #03023f;
  color: white;
  padding: 1rem;
  margin: 0px;
`;

const Footer = styled.footer`
  background: #03023f;
  color: #ccc;
  padding: 1rem;
  text-align: center;
  margim-bottom: 0%;
`;

const Container = styled.div` 
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`; // Container usado para o Flexbox para deixar o footer colado no fim da página

const Main = styled.main`
  flex: 1;
`;

export default function App() {
   const [produtos, setProdutos] = useState([ // listinha de produtos com dados estáticos
        { id: 1, nome: "Produto 1", preço: "200,00"},
        { id: 2, nome: "Produto 2", preço: "500,00"},
        { id: 3, nome: "Produto 3", preço: "1.300,00"},
        { id: 4, nome: "Produto 4", preço: "1.500,00"},
        { id: 5, nome: "Produto 5", preço: "2.000,00"}
    ]);

    return (

    <>
   <Container>
        <Header>
            <h1>Loja de Coisas</h1>
        </Header>
            
        <Main>
            {produtos.map(produto => (
            <Produto
            key={produto.id}
            nome={produto.nome}
            preço={produto.preço} 
            />
            ))}
                
        </Main>

        <Footer>
            © 2026
        </Footer>
    </Container>
    </>

);
}
