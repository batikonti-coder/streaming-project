// Q4 (operation 4). Which movies up to 120 minutes have a name that starts with "The Golden",
// or are comedies or animation? Best rating first, at most 5.
const found = db.titles.find(
  { $or: [{ name: /^The Golden/ }, { genres: { $in: ["Comedy", "Animation"] } }],
    durationMin: { $lte: 120 } },
  { _id: 0, name: 1, genres: 1, durationMin: 1, ratingAvg: { $round: ["$ratingAvg", 1] } }
).sort({ ratingAvg: -1 }).limit(5).toArray();
printjson(found);
