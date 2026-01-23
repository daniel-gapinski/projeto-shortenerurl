# Encurtador de URL

Aplicação completa para encurtar URL desenhado para os seguintes requisitos: 
1. 100M URLs/dia
2. Leitura/escrita no formato 10 para 1
3. URLs armazenadas por um prazo de 10 anos 
4. Disponibilidade 24/7
5. Escala horizontal

---

## Tecnologias Utilizadas

### Frontend


### Stack
- Node.js / Express  
- TypeScript
- Redis
- Cassandra
- Hashids
- Docker

---

## Estrutura do Projeto

### Backend
/src
/controllers
/services
/db
/repositories
/utils
routes.ts
server.ts

---

## Como Rodar o Projeto Localmente

1.  git clone https://github.com/daniel-gapinski/projeto-shortenerurl.git

2. Instalar dependências
Execute dentro da pasta backend:
npm install

3. Docker (necessário ter instalado o docker na máquina): Dentro da pasta backend execute:
3.1. docker run -d -p 6379:6379 --name redis redis
3.2. docker run -d -p 9042:9042 --name cassandra cassandra
3.3. Verificar se as imagens esão rodando: docker ps -a

4. Acessar Container do banco de dados através de: docker exec -it cassandra cqlsh

5. Criar tabela 
CREATE KEYSPACE shortener WITH replication = {
  'class': 'SimpleStrategy',
  'replication_factor': 3
};

CREATE TABLE shortener.url (
  shortcode text PRIMARY KEY,
  long_url text,
  created_at timestamp
);

6. Rodar a API com npm run dev ou yarn dev

Autor
Daniel Augusto Gapinski
LinkedIn: https://linkedin.com/in/daniel-augusto-gapinski-7935b918b/
