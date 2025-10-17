let orders = [
  { id: 1, userId: 1, status: 'PAID', total: 450000 }
];

exports.listOrders = (req, res) => res.json(orders);

exports.getOrder = (req, res) => {
  const o = orders.find(x => x.id === Number(req.params.id));
  if (!o) return res.status(404).json({ message: 'Order not found' });
  res.json(o);
};

exports.createOrder = (req, res) => {
  const id = orders.at(-1)?.id + 1 || 1;
  const o = { id, ...req.body };
  orders.push(o);
  res.status(201).json(o);
};

exports.updateOrder = (req, res) => {
  const i = orders.findIndex(x => x.id === Number(req.params.id));
  if (i === -1) return res.status(404).json({ message: 'Order not found' });
  orders[i] = { ...orders[i], ...req.body };
  res.json(orders[i]);
};

exports.deleteOrder = (req, res) => {
  const i = orders.findIndex(x => x.id === Number(req.params.id));
  if (i === -1) return res.status(404).json({ message: 'Order not found' });
  const [removed] = orders.splice(i, 1);
  res.json(removed);
};