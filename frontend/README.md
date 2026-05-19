# 📚 Sistema de Monitoramento de Chamadas e Faltas

Plataforma desenvolvida para monitoramento de chamadas escolares, permitindo o cadastro de alunos, registro de faltas/presenças e geração de relatórios automáticos.

O sistema foi desenvolvido utilizando React no frontend e Node.js no backend, sem utilização de banco de dados, armazenando os dados em arquivos JSON.

---

# 🚀 Funcionalidades

✅ Cadastro de alunos  
✅ Registro de chamadas  
✅ Controle de faltas e presenças  
✅ Dashboard com indicadores  
✅ Gráfico de alunos com mais faltas  
✅ Relatório de disciplinas com mais faltas  
✅ Relatório de dias com mais faltas  
✅ Interface moderna e responsiva  
✅ Armazenamento local em JSON  
✅ Backend REST API  

---

# 🛠️ Tecnologias Utilizadas

## Frontend
- React
- Vite
- Axios
- Recharts
- CSS3

## Backend
- Node.js
- Express
- Cors
- File System (fs)

---

## Como Executar o Projeto

1️⃣ Clone o repositório
git clone https://github.com/domingosunoesc/Monitoramento-em-tempo_real.git

2️⃣ Entrar na pasta do projeto

cd Monitorachamadas

 ## Executando o Backend

Abra um terminal.

Entre na pasta backend:

cd backend

Instale as dependências:

npm install

Execute o servidor:

node server.js

Se tudo estiver correto aparecerá:

Servidor rodando na porta 3000

O backend estará disponível em:

http://localhost:3000

##  Executando o Frontend

Abra OUTRO terminal.

Entre na pasta frontend:

cd frontend

Instale as dependências:

npm install

Execute o projeto:

npm run dev

Se tudo estiver correto aparecerá:

Local: http://localhost:5173/

Abra no navegador:

http://localhost:5173


## Funcionalidades do Dashboard

O dashboard apresenta:

Total de alunos cadastrados
Total de faltas registradas
Gráfico de alunos com mais faltas
Dias da semana com maior número de faltas
Disciplinas com maior número de faltas

 ## Regras de Funcionamento
Cada chamada é salva no arquivo chamadas.json
Os alunos são armazenados em alunos.json
O sistema calcula automaticamente:
quantidade de faltas por aluno
disciplina com mais faltas
dias com mais faltas

 ## Interface

O sistema possui:

Layout responsivo
Cards informativos
Formulários modernos
Dashboard visual
Gráficos automáticos