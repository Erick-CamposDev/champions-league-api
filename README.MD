# ⚽ Champions League API

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Node](https://img.shields.io/badge/node-%3E%3D%2018-green)
![TypeScript](https://img.shields.io/badge/typescript-6.0.3-blue)
![Express](https://img.shields.io/badge/express-5.2.1-lightgrey)
![License](https://img.shields.io/badge/license-MIT-orange)

API RESTful para gerenciamento de dados sobre clubes e jogadores da Champions League.

---

## 📑 Índice

- [📖 Visão Geral](#-visão-geral)
- [🚀 Tecnologias](#-tecnologias)
- [⚙️ Instalação e Uso](#️-instalação-e-uso)
- [📡 API Endpoints](#-api-endpoints)
- [📂 Estrutura do Projeto](#-estrutura-do-projeto)
- [🧱 Padrão de Código](#-padrão-de-código)
- [🤝 Como Contribuir](#-como-contribuir)
- [📜 Licença](#-licença)

---

## 📖 Visão Geral

A **Champions League API** é uma API RESTful desenvolvida para gerenciar informações sobre clubes e jogadores participantes da Champions League.

Este projeto foi criado com fins educacionais e demonstra boas práticas no desenvolvimento de APIs utilizando **TypeScript** e **Express**, incluindo:

- Organização modular
- Separação de responsabilidades
- Tratamento de erros
- Estrutura escalável

---

## 🚀 Tecnologias

As principais tecnologias utilizadas no projeto:

- **Node.js**
- **TypeScript (v6.0.3)**
- **Express.js (v5.2.1)**
- **CORS (v2.8.6)**
- **TSup** (build)
- **TSX** (desenvolvimento com hot reload)

---

## ⚙️ Instalação e Uso

### 🔧 Pré-requisitos

- Node.js (versão LTS recomendada)
- npm ou yarn

### 📥 Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/champions-league-api.git

# Acesse a pasta do projeto
cd champions-league-api

# Instale as dependências
npm install
```

### 🔐 Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
PORT=3000
```

### ▶️ Executando o Projeto

```bash
# Modo desenvolvimento (hot reload)
npm run start:dev

# Monitoramento contínuo
npm run watch

# Build para produção
npm run build

# Executar versão compilada
npm run start:build
```

---

## 📡 API Endpoints

### 🏆 Clubes

| Método | Endpoint   | Descrição             |
| ------ | ---------- | --------------------- |
| GET    | /api/clubs | Lista todos os clubes |

📌 **Exemplo de resposta:**

```json
[
  {
    "id": 1,
    "name": "Real Madrid",
    "country": "Spain"
  }
]
```

---

### 👤 Jogadores

| Método | Endpoint         | Descrição                     |
| ------ | ---------------- | ----------------------------- |
| GET    | /api/players     | Lista todos os jogadores      |
| GET    | /api/players/:id | Detalha um jogador específico |
| POST   | /api/players     | Cria um novo jogador          |
| PATCH  | /api/players/:id | Atualiza dados de um jogador  |
| DELETE | /api/players/:id | Remove um jogador             |

📌 **Exemplo de criação (POST):**

```json
{
  "name": "Kylian Mbappé",
  "club": "PSG",
  "position": "Forward"
}
```

---

## 📂 Estrutura do Projeto

```bash
src/
│
├── controllers/   # Controladores das rotas
├── services/      # Regras de negócio
├── repositories/  # Acesso a dados
├── models/        # Interfaces e tipos TypeScript
├── routes/        # Definição de rotas
├── data/          # Dados estáticos (clubes)
└── utils/         # Funções utilitárias
```

---

## 🧱 Padrão de Código

O projeto segue o padrão **MVC (Model-View-Controller)** adaptado para APIs:

- **Controllers** → recebem e respondem requisições HTTP
- **Services** → contêm a lógica de negócio
- **Repositories** → manipulam os dados

Esse padrão garante:

- Código organizado
- Fácil manutenção
- Escalabilidade

---

## 🤝 Como Contribuir

Contribuições são sempre bem-vindas!

```bash
# Faça um fork do projeto
# Crie uma branch para sua feature
git checkout -b minha-feature

# Commit suas alterações
git commit -m "feat: minha nova feature"

# Push para o repositório
git push origin minha-feature
```

Depois, abra um **Pull Request** 🚀

---

## 📜 Licença

Este projeto está sob a licença **MIT**.

---

## 👨‍💻 Autor

Desenvolvido por **Erick Campos**

---

## 📌 Sobre o Projeto

Este é um projeto educacional focado em demonstrar:

- Boas práticas com APIs RESTful
- Uso de TypeScript no backend
- Organização profissional de código

---

⭐ Se esse projeto te ajudou, considere dar um star!
