import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';

const app = express();

//Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (req, res) => res.status(200).send('OK'));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log(`Store server running on port ${PORT}`))