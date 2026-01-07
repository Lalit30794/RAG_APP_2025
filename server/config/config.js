import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

export const openAI_API_KEY = process.env.OPENAI_API_KEY || 'your-openai-api-key-here';

// Add other configuration variables as needed
export const PORT = process.env.PORT || 3000;
export const NODE_ENV = process.env.NODE_ENV || 'development';
