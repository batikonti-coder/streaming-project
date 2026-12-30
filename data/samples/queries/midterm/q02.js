// Q2 (operation 2). Save the minute where Aruzhan is now in "Interstellar".
// The first save creates the record (upsert), the next saves only change it.
const key = {
  userId: ObjectId("6770a1b2c3d4e5f607182902"),
  titleId: ObjectId("6770a1b2c3d4e5f607182901")
};
const result = db.watch_history.updateOne(
  key,
  { $set: { progressMin: 120, completed: false, lastWatchedAt: new Date() },
    $setOnInsert: { titleName: "Interstellar" } },
  { upsert: true }
);
printjson(result);
printjson(db.watch_history.findOne(key, { _id: 0, titleName: 1, progressMin: 1, lastWatchedAt: 1 }));
