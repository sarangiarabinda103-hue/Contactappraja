import contactModel from '../models/contactappschema.js';
import mongoose from 'mongoose';


  const getContacts = async (req, res) => {
  try {

    const{ page = 1 , limit = 3} = req.query;

    const options = {
      page: parseInt(page),
      limit: parseInt(limit),
      sort: { first_name: 1 },
    }


    const result = await contactModel.paginate({}, options );

    
    res.render('home',{
      "totalDocs": result.totalDocs,
  "limit": result.limit,
  "totalPages": result.totalPages,
  "currentPage": result.page,
  "Counter": result.pagingCounter,
  "hasPrevPage": result.hasPrevPage,
  "hasNextPage": result.hasNextPage,
  "prevPage": result.prevPage,
  "nextPage": result.nextPage,
  "contacts": result.docs
    });
    
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
}

 const getContact = async (req, res) => {

if (!mongoose.Types.ObjectId.isValid(req.params.id)){
  res.render('404', { message: 'Invalid contact ID' });
}

  try {
    const contact = await contactModel.findById(req.params.id);
    if (!contact) return res.render('404', { message: 'Contact not found' });

    res.render('show-contact', { contact });
  } catch (err) {
    console.error(err);
    res.render('404', { message: 'Contact not found' });
  }
}

 const addContact = async (req, res) => {
  const { first_name, last_name, email, phone, address } = req.body;
  try {
    await contactModel.create({ first_name, last_name, email, phone, address });
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(400).send('Unable to add contact');
  }
}

const updateContact = async (req, res) => {

  

if (!mongoose.Types.ObjectId.isValid(req.params.id)){
  res.render('404', { message: 'Invalid contact ID' });
}
  try {
    const contact = await contactModel.findById(req.params.id);
    if (!contact) return res.render('404', { message: 'Contact not found' });
    res.render('update-contact', { contact });
  } catch (err) {
    console.error(err);
    res.render('404', { message: 'Contact not found' });
  }
}


const updateContactDetails = async (req, res) => {



if (!mongoose.Types.ObjectId.isValid(req.params.id)){
  res.render('404', { message: 'Invalid contact ID' });
}

  const { first_name, last_name, email, phone, address } = req.body;
  try {
    await contactModel.findByIdAndUpdate(req.params.id, {
      first_name,
      last_name,
      email,
      phone,
      address,
    });
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(400).send('Unable to update contact');
  }
}

const deleteContact = async (req, res) => {



if (!mongoose.Types.ObjectId.isValid(req.params.id)){
  res.render('404', { message: 'Invalid contact ID' });
}

  try {
    await contactModel.findByIdAndDelete(req.params.id);
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.redirect('/');
  }
}



export { getContacts, getContact, addContact, updateContact, updateContactDetails, deleteContact };