// Q3 (operation 3). Which movies did Aruzhan not finish? Latest first, at most 10.
const unfinished = db.watch_history.find(
  { userId: ObjectId("6770a1b2c3d4e5f607182902"), completed: false },
  { _id: 0, titleName: 1, progressMin: 1, lastWatchedAt: 1 }
).sort({ lastWatchedAt: -1 }).limit(10).toArray();
printjson(unfinished);
