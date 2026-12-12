import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import 'dotenv/config';
import { validateToken } from './middleware/jwt';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';
import { PostgreSQLAccountRepository } from './repositories/accountRepository';
import { PostgreSQLTransferRepository } from './repositories/transferRepository';
import { PostgreSQLHistoryRepository } from './repositories/historyRepository';
import { AccountService } from './services/accountService';
import { TransferService } from './services/transferService';
import { HistoryService } from './services/historyService';
import { accountHandler } from './handlers/accountHandler';
import { transferHandler } from './handlers/transferHandler';
import { historyHandler } from './handlers/historyHandler';
import { validateTransferRequest } from './services/validation/validator';

const app: Application = express();
const PORT = process.env.PORT || 3000;
const DATABASE_URL = process.env.DATABASE_URL || 'postgresql://localhost:5432/banking';

// Middleware
app.use(cors());
app.use(helmet());
app.use(express.json());

// Database repositories
const accountRepository = new PostgreSQLAccountRepository(DATABASE_URL);
const transferRepository = new PostgreSQLTransferRepository(DATABASE_URL);
const historyRepository = new PostgreSQLHistoryRepository(DATABASE_URL);

// Services
const accountService = new AccountService(accountRepository);
const transferService = new TransferService(transferRepository, accountRepository);
const historyService = new HistoryService(historyRepository, transferRepository, accountRepository);

// Handlers
const accountH = accountHandler(accountService);
const transferH = transferHandler(transferService);
const historyH = historyHandler(historyService);

// Routes
app.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString()
  });
});

app.post('/accounts', accountH.createAccount.bind(accountH));
app.patch('/accounts/:id', validateToken, accountH.updateStatus.bind(accountH));
app.get('/accounts/:id/balance', validateToken, accountH.getBalance.bind(accountH));
app.post('/transfers', validateToken, validateTransferRequest, transferH.create.bind(transferH));
app.get('/transfers/:id', validateToken, transferH.get.bind(transferH));
app.get('/transfers', validateToken, transferH.list.bind(transferH));
app.get('/accounts/:id/transfers', validateToken, historyH.list.bind(historyH));
app.get('/transfers/export', validateToken, historyH.export.bind(historyH));

// Error handlers
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`Database: ${DATABASE_URL}`);
});

export default app;
