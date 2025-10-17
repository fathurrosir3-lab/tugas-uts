let vouchers = [
  { id: 1, code: 'DISC10', percent: 10 }
];

exports.listVouchers = (req, res) => res.json(vouchers);
exports.getVoucher = (req, res) => {
  const v = vouchers.find(x => x.id === Number(req.params.id));
  if (!v) return res.status(404).json({ message: 'Voucher not found' });
  res.json(v);
};
exports.createVoucher = (req, res) => {
  const id = vouchers.at(-1)?.id + 1 || 1;
  const v = { id, ...req.body };
  vouchers.push(v);
  res.status(201).json(v);
};
exports.updateVoucher = (req, res) => {
  const i = vouchers.findIndex(x => x.id === Number(req.params.id));
  if (i === -1) return res.status(404).json({ message: 'Voucher not found' });
  vouchers[i] = { ...vouchers[i], ...req.body };
  res.json(vouchers[i]);
};
exports.deleteVoucher = (req, res) => {
  const i = vouchers.findIndex(x => x.id === Number(req.params.id));
  if (i === -1) return res.status(404).json({ message: 'Voucher not found' });
  const [removed] = vouchers.splice(i, 1);
  res.json(removed);
};