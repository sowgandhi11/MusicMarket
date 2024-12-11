import { Sequelize } from 'sequelize';

// Environment variable types
const {
  DB_NAME,
  DB_USER,
  DB_PASS,
  DB_HOST,
  DB_PORT
} = process.env;

if (!DB_NAME || !DB_USER || !DB_PASS || !DB_HOST || !DB_PORT) {
  throw new Error('Database environment variables are not properly set.');
}

// Configure Sequelize for Amazon RDS PostgreSQL
const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
  host: DB_HOST,
  dialect: 'postgres', 
  port: parseInt(DB_PORT, 10), // Convert port to a number
  logging: false,
  pool: {
    max: 10, 
    min: 0,  
    acquire: 30000, 
    idle: 10000, 
  },
});

// Authenticate the connection
sequelize.authenticate()
  .then(() => {
    console.log('Connected to the PostgreSQL RDS database successfully.');
  })
  .catch((error: Error) => {
    console.error('Unable to connect to the database:', error);
  });

export default sequelize;
