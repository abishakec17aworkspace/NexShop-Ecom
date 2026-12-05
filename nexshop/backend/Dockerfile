
# 1. Select Node.js base image
FROM node:22-alpine

# 2. Set working directory
WORKDIR /backend

# 3. Copy package files
COPY package*.json ./

# 4. Install production dependencies
RUN npm install --omit=dev

# 5. Copy backend source code
COPY . .

# 6. Application port
EXPOSE 5000

# 7. Start backend application
CMD ["npm", "start"]
