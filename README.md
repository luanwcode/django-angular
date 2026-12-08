# DjangoAndAngular

Projeto de uma tela de login com autenticação e gerenciamento de usuários desenvolvido com Angular, Django REST Framework e PostgreSQL, utilizando Docker Compose para execução dos serviços.

## Tecnologias utilizadas

- **Frontend:** Angular
- **Backend:** Django e Django REST Framework
- **Banco de dados:** PostgreSQL
- **Servidor web:** Nginx
- **Containerização:** Docker e Docker Compose

## Pré-requisitos

Antes de executar o projeto, é necessário ter instalado:

- [Git](https://git-scm.com/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)

O Docker Desktop deve estar em execução.

## Instalação e execução

### 1. Clone o repositório

```bash
git clone <URL_DO_REPOSITORIO>
```

Entre na pasta do projeto:

```bash
cd DjangoAndAngular
```

### 2. Configure as variáveis de ambiente

Crie uma cópia do arquivo `.env.example`, renomeando-a para `.env`.

No Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

No Linux/macOS:

```bash
cp .env.example .env
```

Abra o arquivo `.env` e configure as variáveis necessárias:

```env
POSTGRES_DB=django_project
POSTGRES_USER=django_user
POSTGRES_PASSWORD=sua_senha

DJANGO_SECRET_KEY=sua_secret_key
DJANGO_DEBUG=True
```

**Importante:** utilize uma senha própria e uma `DJANGO_SECRET_KEY` diferente da utilizada no desenvolvimento original.

### 3. Construa e inicie os containers

Na pasta raiz do projeto, execute:

```bash
docker compose up -d --build
```

Esse comando construirá as imagens necessárias e iniciará os três serviços:

- Angular com Nginx;
- Django;
- PostgreSQL.

### 4. Execute as migrações

Após os containers iniciarem, execute:

```bash
docker compose exec backend python manage.py migrate
```

Esse comando cria as tabelas necessárias no PostgreSQL.

### 5. Crie um superusuário (opcional)

Para acessar o painel administrativo do Django, execute:

```bash
docker compose exec backend python manage.py createsuperuser
```

Siga as instruções exibidas no terminal para criar suas credenciais.

## Acessando a aplicação

Após a inicialização, a aplicação estará disponível nos seguintes endereços:

| Serviço | Endereço |
|---|---|
| Aplicação Angular | http://localhost |
| API Django | http://localhost/api/ |
| Administração Django | http://localhost/admin/ |
| PostgreSQL | localhost:5433 |

## Gerenciamento dos containers

Para iniciar o projeto novamente:

```bash
docker compose up -d
```

Para interromper os serviços:

```bash
docker compose down
```

Para visualizar o estado dos containers:

```bash
docker compose ps
```

Para visualizar os logs:

```bash
docker compose logs
```

**Observação:** os dados do PostgreSQL são armazenados em um volume Docker persistente. Portanto, executar `docker compose down` não apaga os registros do banco de dados.

Não utilize `docker compose down -v` se desejar preservar esses dados.