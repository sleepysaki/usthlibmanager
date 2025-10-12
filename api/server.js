const express = require('express');
const cors = require('cors');
const app = express();
require('dotenv').config();
const connectDB = require('./config/db');
const PORT = process.env.PORT || 5001;

const bookRoutes = require('./routes/bookRoutes');
const authorRoutes = require('./routes/authorRoutes');
const userRoutes = require('./routes/userRoutes');
const loanRoutes = require('./routes/loanRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const authRoutes = require('./routes/authRoutes');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

connectDB();

app.use(express.json());
app.use(cors({ origin: '*' }));

app.get('/', (req, res) => {
    res.status(200).json({
        message:
            'This is the API for the Library management system. For further endpoints you can visit the GitHub repo: https://github.com/adam-dev2/library-management-api',
    });
});

app.use('/api/books', bookRoutes);
app.use('/api/authors', authorRoutes);
app.use('/api/users', userRoutes);
app.use('/api/loans', loanRoutes);
app.use('/api/books', reviewRoutes);
app.use('/api/auth', authRoutes);

app.use('/uploads', express.static('uploads'));

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Listening on port: ${PORT}`);
});
