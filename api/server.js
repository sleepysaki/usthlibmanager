const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const multer = require('multer');
const connectDB = require('./config/db');

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5001;

connectDB();

app.use(express.json());
app.use(cors({ origin: '*' })); // Allow all origins for now — later restrict for security

const upload = multer({ dest: 'uploads/' });
app.use('/uploads', express.static('uploads')); // Serve uploaded files

const bookRoutes = require('./routes/bookRoutes');
const authorRoutes = require('./routes/authorRoutes');
const userRoutes = require('./routes/userRoutes');
const loanRoutes = require('./routes/loanRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const authRoutes = require('./routes/authRoutes');

app.get('/', (req, res) => {
    res.status(200).json({
        message:
            '📚 Library Management API is running. Visit the GitHub repo for endpoints: https://github.com/adam-dev2/library-management-api',
    });
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/books', reviewRoutes);
app.use('/api/authors', authorRoutes);
app.use('/api/loans', loanRoutes);

app.listen(PORT, '0.0.0.0', () => {
    console.log(`✅ Server running on port ${PORT}`);
});
