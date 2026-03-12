import './config/env.js';

import express from 'express';

import book_router from './routes/books.js';
import review_router from './routes/reviews.js';
import user_router from './routes/users.js';
import search_router from './routes/search.js';

const app = express();
const port = 3000;

// For parsing POST request body info
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/api/version/', (_, res) => {
    res.send({
        status: 200,
        version: "1.1.0"
    });
});

// Mount router(s) to specified route(s)

app.use('/api/books/', book_router);
app.use('/api/reviews/', review_router);
app.use('/api/users/', user_router);
app.use('/api/search/', search_router);

// Start listening for requests on port X
app.listen(port);