let ratings = [
  { id: 1, productId: 1, score: 5, comment: 'mantap' }
];

exports.listRatings = (req, res) => res.json(ratings);
exports.getRating = (req, res) => {
  const r = ratings.find(x => x.id === Number(req.params.id));
  if (!r) return res.status(404).json({ message: 'Rating not found' });
  res.json(r);
};
exports.createRating = (req, res) => {
  const id = ratings.at(-1)?.id + 1 || 1;
  const r = { id, ...req.body };
  ratings.push(r);
  res.status(201).json(r);
};
exports.updateRating = (req, res) => {
  const i = ratings.findIndex(x => x.id === Number(req.params.id));
  if (i === -1) return res.status(404).json({ message: 'Rating not found' });
  ratings[i] = { ...ratings[i], ...req.body };
  res.json(ratings[i]);
};
exports.deleteRating = (req, res) => {
  const i = ratings.findIndex(x => x.id === Number(req.params.id));
  if (i === -1) return res.status(404).json({ message: 'Rating not found' });
  const [removed] = ratings.splice(i, 1);
  res.json(removed);
};