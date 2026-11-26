# Minha Biblioteca UI

## Sobre o projeto

Projeto desenvolvido como atividade pratica de criacao de uma biblioteca de componentes reutilizaveis utilizando React, Vite e Tailwind CSS.

## Componentes

- Button: possui variantes primary, danger e secondary.
- Badge: possui variantes primary, success, warning e danger.
- Input: campo de entrada reutilizavel que recebe props.
- Card: componente de cartao estilizado com Tailwind CSS.
- Alert: possui variantes success, error e warning.

## Configuracao do Tailwind CSS

O Tailwind CSS foi instalado e configurado no projeto Vite.

O arquivo tailwind.config.js possui a diretiva content apontando para:

- ./index.html
- ./src/**/*.{js,ts,jsx,tsx}

As diretivas do Tailwind foram adicionadas ao arquivo src/index.css e importadas no main.jsx.

## Reflexao: vantagens e desvantagens do Tailwind CSS

Uma das principais vantagens do Tailwind CSS e permitir a estilizaÃ§Ã£o diretamente nos componentes, utilizando classes utilitarias. Isso facilita a reutilizacao, agiliza o desenvolvimento e permite criar variacoes visuais de forma simples por meio de props.

Outra vantagem e manter os estilos proximos ao codigo do componente, facilitando a manutencao e reduzindo a necessidade de criar muitos arquivos CSS separados.

Como desvantagem, o codigo JSX pode ficar com muitas classes, tornando a leitura mais dificil em componentes complexos. Tambem e necessario conhecer as classes do Tailwind e organizar bem os componentes para evitar repeticao de estilos.

Em comparacao com o CSS tradicional, o Tailwind oferece mais agilidade e padronizacao, enquanto o CSS tradicional pode proporcionar uma separacao mais clara entre estrutura e apresentacao.

## Tecnologias utilizadas

- React
- Vite
- JavaScript
- JSX
- Tailwind CSS
- HTML

## Como executar

1. Instale o Node.js.
2. Execute npm install.
3. Execute npm run dev.
4. Abra o endereco apresentado no terminal.

## Autor

Projeto desenvolvido como atividade academica.
