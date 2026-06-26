
import express from 'express';
import mongoose from 'mongoose';
import contactModel from './contact-template/models/contactappschema.js';
import contactRoutes from './routes/contacts routes .js';
import connectDB from './contact-template/config/database.js';


const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: false }));
app.use(express.static('public'));
app.use(contactRoutes);

const PORT = process.env.PORT || 3000;

connectDB();






app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});  