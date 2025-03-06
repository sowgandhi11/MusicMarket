FROM node:18

WORKDIR /app

# Copy package.json and install dependencies
COPY package.json package-lock.json ./

RUN npm install

# Copy the rest of the project
COPY . .

# Only start Hardhat node (No compilation or deployment)
CMD ["npx", "hardhat", "node"]
