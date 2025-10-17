let buyers = [
  { id: 1, name: 'Buyer One', phone: '0812222093883' }
];

exports.listBuyers = (req, res) => res.json(buyers);
exports.getBuyer = (req, res) => {
  const b = buyers.find(x => x.id === Number(req.params.id));
  if (!b) return res.status(404).json({ message: 'Buyer not found' });
  res.json(b);
};
exports.createBuyer = (req, res) => {
  const id = buyers.at(-1)?.id + 1 || 1;
  const b = { id, ...req.body };
  buyers.push(b);
  res.status(201).json(b);
};
exports.updateBuyer = (req, res) => {
  const i = buyers.findIndex(x => x.id === Number(req.params.id));
  if (i === -1) return res.status(404).json({ message: 'Buyer not found' });
  buyers[i] = { ...buyers[i], ...req.body };
  res.json(buyers[i]);
};
exports.deleteBuyer = (req, res) => {
  const i = buyers.findIndex(x => x.id === Number(req.params.id));
  if (i === -1) return res.status(404).json({ message: 'Buyer not found' });
  const [removed] = buyers.splice(i, 1);
  res.json(removed);
};