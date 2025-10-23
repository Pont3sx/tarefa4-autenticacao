# Tarefa 4 – Atividade: Implementação de Autenticação

## Tecnologias
- Node.js
- Express
- Thunder Client (para testes)

## Como executar
1. Instale as dependências:
    npm install
2. Execute o servidor: 
    node server.js
3. Acesse:
- **Login:** `POST /login`
  ```json
  {
    "username": "samily",
    "password": "senha456"
  }
  ```
  Retorna:
  ```json
  {
    "token": "Meu-token-secreto"
  }
  ```
- **Tarefas:** `GET /tasks`
  - Header: `Authorization: Meu-token-secreto`
  - Retorna:
  ```json
  {
    "tasks": ["Tarefa 1", "Tarefa 2", "Tarefa 3"]
  }

## ETAPA 7 — Subir para o GitHub

1. Crie o repositório (exemplo: `tarefa4-autenticacao`).
2. No terminal:
```bash
git init
git add .
git commit -m "Implementação da autenticação e rota protegida"
git branch -M main
git remote add origin https://github.com/seu-usuario/tarefa4-autenticacao.git
git push -u origin main