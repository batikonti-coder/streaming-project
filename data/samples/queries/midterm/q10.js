// Q10 (operation 10). Aruzhan deletes "The Broken Station" from the watch history.
const result = db.watch_history.deleteOne({
  userId: ObjectId("6770a1b2c3d4e5f607182902"),
  titleId: ObjectId("695ff85c7266f06bfcdc805e")
});
printjson(result); // the second run gives deletedCount: 0
