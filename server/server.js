import express from 'express'
import errorHandler from './middlewares/errorHandler.js';
import usersRoutes from './routers/usersRoutes.js';
import contactsRoutes from './routers/contactsRoutes.js';
import ragAppRoutes from './routers/ragAppRoutes.js';

import aiAgentRoutes from './routers/aiAgentRoutes.js';
import otpgenratorRoutes from './routers/otpgenratorRoutes.js';
const app = express();
import cors from 'cors';
app.use(cors());
import bodyParser from 'body-parser';
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(errorHandler);

// Mount the users routes
  app.use('/api/users', usersRoutes);

// Mount the contacts routes
app.use('/api/contacts', contactsRoutes);

// Mount the otpgenrator routes
app.use('/api/otp', otpgenratorRoutes);


// Mount the aiAgent routes
app.use('/api/aiAgent', aiAgentRoutes);

// RAG App Routes
app.use('/api/ragApp', ragAppRoutes);

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
