# 💊 Projeto Farmácia - Frontend

Aplicação frontend desenvolvida em React + TypeScript para gerenciamento de categorias de uma farmácia.

O projeto implementa um CRUD completo consumindo uma API REST pública.

---

## 🚀 Tecnologias Utilizadas

- React
- TypeScript
- Vite
- React Router DOM
- Axios
- React Toastify
- TailwindCSS
- Lucide React (ícones)

---

## 📌 Funcionalidades

✔ Criar nova categoria  
✔ Listar categorias cadastradas  
✔ Editar categoria existente  
✔ Deletar categoria com confirmação  
✔ Feedback visual com Toast (sucesso/erro)  
✔ Interface responsiva  

---

## 🧱 Arquitetura do Projeto

Separação por responsabilidade:

```
src/
 ├── components/
 │    ├── navbar/
 │    └── footer/
 │
 ├── pages/
 │    └── categorias/
 │         ├── ListaCategorias.tsx
 │         ├── CardCategoria.tsx
 │         ├── FormularioCategoria.tsx
 │         └── DeletarCategoria.tsx
 │
 ├── service/
 │    └── service.ts
```

### 🔹 Padrões aplicados

- Separação de responsabilidades
- Reuso de componente para Create/Edit
- Camada de serviço centralizada
- Componentização da UI
- Estrutura escalável

---

## 🌐 API Utilizada

Base URL:

```
https://farmacia-js12.onrender.com
```

Endpoints utilizados:

- GET /categorias
- GET /categorias/:id
- POST /categorias
- PUT /categorias/:id
- DELETE /categorias/:id

---

## ⚙️ Como rodar o projeto localmente

```bash
# Clonar o repositório
git clone https://github.com/seu-usuario/projeto-farmacia.git

# Entrar na pasta
cd projeto-farmacia

# Instalar dependências
npm install

# Rodar o projeto
npm run dev
```

---

## 🔮 Melhorias Futuras

- Autenticação de usuário
- Proteção de rotas
- Paginação
- Filtros de busca
- Testes automatizados
- Refatoração do service para desacoplamento total do estado
- Deploy em produção

---

## 👩‍💻 Autora

Projeto desenvolvido para fins de estudo e evolução em Frontend Engineering.
