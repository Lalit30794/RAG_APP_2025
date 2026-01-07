export const getContact = (req, res) => {
  console.info('Fetching contact');
  res.status(200).json({ message: 'Contact fetched successfully' });
};

export const createContact = (req, res) => {
  const newContact = req.body;
  if (!newContact.name || !newContact.email) {
    res.status(400).json({ message: 'Name and email are required' });
    return;
  }
  console.log('Creating new contact:', newContact);
  res.status(201).json({ message: 'Contact created', contact: newContact });
};

export const updateContact = (req, res) => {
  const updatedContact = req.body;
  if (!updatedContact.id) {
    res.status(400).json({ message: 'Contact ID is required for update' });
    return;
  }
  res.status(200).json({ message: 'Contact updated', contact: updatedContact });
};

export const deleteContact = (req, res) => {
  const contactId = req.params.id;
  if (!contactId) {
    res.status(400).json({ message: 'Contact ID is required for deletion' });
    return;
  }
  res.status(200).json({ message: 'Contact deleted', contactId });
};

