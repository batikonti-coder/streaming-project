// Q1 (operation 1). What does the title page show for "Interstellar"?
const title = db.titles.findOne(
  { _id: ObjectId("6770a1b2c3d4e5f607182901") },
  { _id: 0, name: 1, releaseYear: 1, durationMin: 1, genres: 1,
    ratingAvg: { $round: ["$ratingAvg", 1] }, ratingCount: 1 }
);
printjson(title);
