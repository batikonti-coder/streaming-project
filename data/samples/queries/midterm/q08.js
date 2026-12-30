// Q8 (operation 8). Which 5 titles had the most viewers in December 2026?
// $lookup follows the reference titleId from watch_history to titles.
const top = db.watch_history.aggregate([
  { $match: { lastWatchedAt: { $gte: ISODate("2026-12-01"), $lt: ISODate("2027-01-01") } } },
  { $group: { _id: "$titleId", viewers: { $sum: 1 } } },
  { $sort: { viewers: -1, _id: 1 } },
  { $limit: 5 },
  { $lookup: { from: "titles", localField: "_id", foreignField: "_id", as: "title" } },
  { $unwind: "$title" },
  { $project: { _id: 0, name: "$title.name", genres: "$title.genres", viewers: 1 } }
]).toArray();
printjson(top);
