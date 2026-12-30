// Q12 (operation 12). Which 5 titles are the newest in the catalogue?
// An ObjectId starts with its creation time, so sorting by _id gives the newest first.
const newest = db.titles.find(
  {},
  { _id: 0, name: 1, releaseYear: 1, genres: 1 }
).sort({ _id: -1 }).limit(5).toArray();
printjson(newest);
