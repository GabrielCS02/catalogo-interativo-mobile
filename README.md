# Catálogo Interativo Mobile

Aplicativo desenvolvido para a disciplina de **Mobile Development** do curso de Análise e Desenvolvimento de Sistemas.

O projeto consiste em um catálogo de produtos desenvolvido em **React Native com Expo**, utilizando dados da API pública **DummyJSON**. A aplicação permite realizar login, navegar entre produtos masculinos e femininos, visualizar diferentes categorias, consultar informações detalhadas dos produtos e realizar logout.

## Funcionalidades

* Login com validação dos campos;
* Armazenamento temporário do estado de autenticação;
* Catálogo de produtos dividido entre **Masculino** e **Feminino**;
* Navegação entre diferentes categorias de produtos;
* Consumo de dados da API DummyJSON;
* Tela de detalhes do produto;
* Exibição de:

  * imagem;
  * nome;
  * descrição;
  * preço;
  * preço anterior;
  * percentual de desconto;
* Logout com retorno para a tela de login;
* Tratamento de carregamento e erros durante as requisições.

## Categorias disponíveis

### Produtos masculinos

* Camisas;
* Calçados;
* Relógios.

Categorias utilizadas na API:

```text
mens-shirts
mens-shoes
mens-watches
```

### Produtos femininos

* Bolsas;
* Vestidos;
* Joias;
* Calçados;
* Relógios.

Categorias utilizadas na API:

```text
womens-bags
womens-dresses
womens-jewellery
womens-shoes
womens-watches
```

## Tecnologias utilizadas

* React Native;
* Expo;
* TypeScript;
* Axios;
* Redux Toolkit;
* React Redux;
* React Navigation;
* DummyJSON API.

## Integração com a DummyJSON

Os produtos são carregados através da API pública DummyJSON.

Para consultar produtos de uma determinada categoria, a aplicação utiliza o endpoint:

```text
https://dummyjson.com/products/category/{categoria}
```

Exemplo:

```text
https://dummyjson.com/products/category/mens-shirts
```

Para consultar os detalhes de um produto selecionado, é realizada uma requisição utilizando o identificador do produto.

```text
https://dummyjson.com/products/{id}
```

As requisições HTTP são centralizadas utilizando **Axios**.

## Estrutura do projeto

A aplicação foi organizada separando responsabilidades entre componentes, telas, serviços, gerenciamento de estado e tipagens.

```text
catalogo-interativo-mobile/
├── assets/
├── src/
│   ├── components/
│   ├── navigation/
│   ├── screens/
│   ├── services/
│   ├── store/
│   │   └── slices/
│   └── types/
├── App.tsx
├── app.json
├── index.ts
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

### Principais responsabilidades

**`components/`**
Componentes reutilizáveis utilizados na interface.

**`navigation/`**
Configuração da navegação entre as telas.

**`screens/`**
Telas principais do aplicativo, como login, catálogo e detalhes do produto.

**`services/`**
Configuração do Axios e comunicação com a API DummyJSON.

**`store/`**
Configuração do Redux Toolkit e gerenciamento do estado global da aplicação.

**`types/`**
Definições TypeScript utilizadas no projeto.

## Requisitos

Para executar o projeto é necessário possuir:

* Node.js;
* npm;
* Expo;
* dispositivo móvel com Expo Go ou emulador Android/iOS.

## Instalação

Clone o repositório:

```bash
git clone https://github.com/GabrielCS02/catalogo-interativo-mobile.git
```

Acesse a pasta do projeto:

```bash
cd catalogo-interativo-mobile
```

Instale as dependências:

```bash
npm install
```

## Execução

Inicie o projeto utilizando:

```bash
npx expo start
```

Após iniciar o Expo, é possível:

* escanear o QR Code utilizando o aplicativo Expo Go;
* executar o aplicativo em um emulador Android;
* executar em um simulador iOS quando disponível.

## Fluxo da aplicação

O fluxo principal da aplicação é:

```text
Login
  ↓
Catálogo
  ├── Produtos Masculinos
  └── Produtos Femininos
        ↓
Seleção do produto
        ↓
Detalhes do Produto
        ↓
Retorno ao Catálogo
        ↓
Logout
        ↓
Login
```

## Telas do aplicativo

### Login

Tela utilizada para entrada no aplicativo, com validação dos campos de e-mail e senha.

![Tela de Login](docs/images/01-login.png)

### Catálogo Masculino

A aba de produtos masculinos permite navegar entre as categorias de camisas, calçados e relógios.

![Catálogo Masculino](docs/images/02-catalogo-masculino.png)

### Catálogo Feminino

A aba de produtos femininos apresenta bolsas, vestidos, joias, calçados e relógios.

![Catálogo Feminino](docs/images/03-catalogo-feminino.png)

### Detalhes do Produto

Ao selecionar um produto, o aplicativo apresenta suas principais informações, incluindo imagem, nome, descrição, preço e desconto.

![Detalhes do Produto](docs/images/04-detalhes-produto.png)

## Gerenciamento de estado

O projeto utiliza **Redux Toolkit** para controlar o estado de autenticação.

Após o login, o estado da sessão é mantido temporariamente durante a utilização do aplicativo. Ao selecionar **Sair**, os dados de autenticação são removidos e o usuário retorna à tela de login.

## Tratamento de requisições

Durante o consumo da API, a aplicação apresenta estados específicos para:

* carregamento dos produtos;
* carregamento dos detalhes;
* falhas durante as requisições.

Isso evita que a interface permaneça sem resposta enquanto os dados estão sendo consultados.

## Objetivo acadêmico

O projeto foi desenvolvido com o objetivo de aplicar na prática conceitos estudados na disciplina de Mobile Development, incluindo:

* desenvolvimento de interfaces com React Native;
* criação e reutilização de componentes;
* navegação entre telas;
* gerenciamento de estado;
* consumo de APIs REST;
* requisições assíncronas;
* tipagem com TypeScript;
* organização de projetos mobile.

## Autor

**Gabriel Costa**

Curso de **Análise e Desenvolvimento de Sistemas**
UniFECAF

GitHub: [GabrielCS02](https://github.com/GabrielCS02)
