let products = [
  { id: 1, name: 'Keyboard', price: 300000 },
  { id: 2, name: 'Mouse', price: 150000 }
];

exports.listProducts = (req, res) => res.json(products);

exports.getProduct = (req, res) => {
  const p = products.find(x => x.id === Number(req.params.id));
  if (!p) return res.status(404).json({ message: 'Product not found' });
  res.json(p);
};

exports.createProduct = (req, res) => {
  const id = products.at(-1)?.id + 1 || 1;
  const p = { id, ...req.body };
  products.push(p);
  res.status(201).json(p);
};

exports.updateProduct = (req, res) => {
  const i = products.findIndex(x => x.id === Number(req.params.id));
  if (i === -1) return res.status(404).json({ message: 'Product not found' });
  products[i] = { ...products[i], ...req.body };
  res.json(products[i]);
};

exports.deleteProduct = (req, res) => {
  const i = products.findIndex(x => x.id === Number(req.params.id));
  if (i === -1) return res.status(404).json({ message: 'Product not found' });
  const [removed] = products.splice(i, 1);
  res.json(removed);
};