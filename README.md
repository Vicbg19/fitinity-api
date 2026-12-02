# API Fitinity Community

API REST desenvolvida em Node.js e Express para dar suporte à aplicação **Fitinity Community**, oferecendo cadastro e autenticação de usuários com JWT, gerenciamento de perfis com upload de avatar, publicações com imagem opcional, curtidas e comentários.

## Integrantes
- Victor de Souza Almeida


## Tecnologias Utilizadas
- **Node.js** e **Express.js**
- **MySQL** (`mysql2/promise`)
- **JWT** (`jsonwebtoken`) e **bcrypt**
- **Multer** (upload de imagens com validação de tipo MIME e tamanho)
- **Swagger UI / OpenAPI 3.0** (`swagger-ui-express`, `yamljs`)

## Pré-requisitos
- Node.js (v18+)
- MySQL (v8+)

## Instalação e Configuração

1. Clone o repositório e instale as dependências:
   ```bash
   git clone <url-do-repositorio>
   cd fitinity-api
   npm install
   ```

2. Crie o banco de dados executando o script SQL (`database.sql`) no MySQL.

3. Crie um arquivo `.env` na raiz com base no `.env.example`:
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=sua_senha
   DB_NAME=fitinity_db
   JWT_SECRET=sua_chave_secreta
   JWT_EXPIRES_IN=1d
   ```

4. Certifique-se de que a pasta `uploads/` existe na raiz do projeto.

## Execução
```bash
# Modo desenvolvimento
npm run dev

# Modo padrão
npm start
```

## Documentação dos Endpoints
Com a API em execução, acesse a documentação interativa do Swagger em:
- `http://localhost:3000/api/docs`
