// Q13 (operation 4). Which rated movies made after 2015 can a student watch in the evening,
// without horror and crime and not longer than 120 minutes? Best rating first, at most 5.
const evening = db.titles.find(
  { $and: [{ releaseYear: { $gt: 2015 } }, { ratingCount: { $ne: 0 } }],
    $nor: [{ genres: "Horror" }, { genres: "Crime" }],
    durationMin: { $not: { $gt: 120 } } },
  { _id: 0, name: 1, releaseYear: 1, genres: 1, durationMin: 1,
    ratingAvg: { $round: ["$ratingAvg", 1] } }
).sort({ ratingAvg: -1 }).limit(5).toArray();
printjson(evening);
