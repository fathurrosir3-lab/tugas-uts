let users = [
  { id: 1, email: 'shohibulburok@gmail.com', username: 'sohib' },
  { id: 2, email: 'ikbal@gmail.com', username: 'ikbal' }
];

exports.getAllUsers = (req, res) => res.json(users);

exports.getUserById = (req, res) => {
  const id = Number(req.params.id);
  const u = users.find(x => x.id === id);
  if (!u) return res.status(404).json({ message: 'User not found' });
  res.json(u);
};

exports.createUser = (req, res) => {
  const id = users.at(-1)?.id + 1 || 1;
  const { email, username } = req.body;
  const u = { id, email, username };
  users.push(u);
  res.status(201).json(u);
};

exports.updateUser = (req, res) => {
  const id = Number(req.params.id);
  const i = users.findIndex(x => x.id === id);
  if (i === -1) return res.status(404).json({ message: 'User not found' });
  users[i] = { ...users[i], ...req.body };
  res.json(users[i]);
};

exports.deleteUser = (req, res) => {
  const id = Number(req.params.id);
  const i = users.findIndex(x => x.id === id);
  if (i === -1) return res.status(404).json({ message: 'User not found' });
  const [removed] = users.splice(i, 1);
  res.json(removed);
};