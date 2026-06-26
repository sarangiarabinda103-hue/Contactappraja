import express from 'express';
import contactModel from '../contact-template/models/contactappschema.js';
import{ getContacts , getContact , addContact , updateContact , updateContactDetails , deleteContact } from '../contact-template/Controller/contacts controller.js';

const router = express.Router();

router.get('/',getContacts);

router.get('/show-contact/:id', getContact);

router.get('/add-contact', (req, res) => {
  res.render('add-contact');
});

router.post('/add-contact', addContact);

router.get('/update-contact/:id', updateContact);

router.post('/update-contact/:id', updateContactDetails);

router.get('/delete-contact/:id', deleteContact);

export default router;
