
# Imagem base do Python
FROM python:3.14-slim

# Impede que o Python gere arquivos .pyc
ENV PYTHONDONTWRITEBYTECODE=1

# Faz os logs aparecerem imediatamente no terminal
ENV PYTHONUNBUFFERED=1

# Define o diretório de trabalho dentro do container
WORKDIR /app

# Copia o arquivo de dependências
COPY requirements.txt .

# Instala as dependências
RUN pip install --no-cache-dir -r requirements.txt

# Copia o restante do backend
COPY . .

# Expõe a porta utilizada pelo Django
EXPOSE 8000
