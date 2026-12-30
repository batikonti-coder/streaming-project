// Q6 (operation 6). Aruzhan rates "Interstellar" with 9. The title must show the new average.
const userId = ObjectId("6770a1b2c3d4e5f607182902");
const titleId = ObjectId("6770a1b2c3d4e5f607182901");
const score = 9;

if (db.ratings.findOne({ userId, titleId })) {
  print("This user has already rated this title");
} else {
  // Step 1: save the rating.
  printjson(db.ratings.insertOne({ userId, titleId, score, createdAt: new Date() }));

  // Step 2: update the computed fields of the title.
  // new average = (average * count + score) / (count + 1)
  const title = db.titles.findOne({ _id: titleId });
  const newAvg = (title.ratingAvg * title.ratingCount + score) / (title.ratingCount + 1);
  printjson(db.titles.updateOne(
    { _id: titleId },
    { $inc: { ratingCount: 1 }, $set: { ratingAvg: newAvg } }
  ));
}
printjson(db.titles.findOne({ _id: titleId }, { _id: 0, name: 1, ratingAvg: 1, ratingCount: 1 }));
