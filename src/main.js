import './config/env.js';

import express from 'express';
import * as router from './routes/routes.js';

const app = express();
const port = 3000;

// For parsing POST request body info
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/api/version/', (_, res) => {
    res.send({
        status: 200,
        version: "1.2.0"
    });
});

// Mount router(s) to specified route(s)

app.use('/api/books/', router.books);
app.use('/api/reviews/', router.reviews);
app.use('/api/users/', router.users);
app.use('/api/search/', router.search);
app.use('/api/library/', router.library);

// Start listening for requests on port X
app.listen(port);