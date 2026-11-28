
# Imagen base de Node.js
FROM node:24-alpine

# Directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar dependencias
RUN npm install --omit=dev

# Copiar el resto de la aplicación
COPY server.js ./

# Puerto de la aplicación
EXPOSE 3000

# Iniciar servidor
CMD ["node", "server.js"]
