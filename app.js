const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const helmet = require('helmet');

const routes = require('./routes');

const app = express();

// middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// health
app.get('/', (req, res) => res.send('Server running!'));

// mount all routes
app.use('/', routes);

// 404
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
