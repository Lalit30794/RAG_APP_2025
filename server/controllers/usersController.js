export const getUsers = (req, res) => {
  console.info('Fetching user list');
  res.status(200).json({ message: 'Hello, I am entered' });
};

export const createUser = (req, res) => {
  const newUser = req.body;
  if (!newUser.name || !newUser.email) {
    res.status(400).json({ message: 'Name and email are required' });
    return;
  }
  console.log('Creating new user:', newUser);
  res.status(201).json({ message: 'User created', user: newUser });
};

export const updateUser = (req, res) => {
  const updatedUser = req.body; 
  if (!updatedUser.id) {
    res.status(400).json({ message: 'User ID is required for update' });
    return;
  }
  res.status(200).json({ message: 'User updated', user: updatedUser });
};

export const deleteUser = (req, res) => {
  const userId = req.params.id;
    if (!userId) {
        res.status(400).json({ message: 'User ID is required for deletion' });
        return;
    }
  res.status(200).json({ message: 'User deleted', userId });
};


