// Q11 (operation 11). The administrator renames "The Lost Mirror". All copies must change too.
const titleId = ObjectId("695aff3cafccb98e2a3fdf94");
const newName = "The Lost Mirror: Part One";

// Step 1: change the title itself.
printjson(db.titles.updateOne({ _id: titleId }, { $set: { name: newName } }));

// Step 2: change the copies. If this step fails, run the file again:
// $ne finds only the records that still have the old name.
printjson(db.watch_history.updateMany(
  { titleId: titleId, titleName: { $ne: newName } },
  { $set: { titleName: newName } }
));

const oldCopies = db.watch_history.countDocuments({ titleId: titleId, titleName: { $ne: newName } });
print("Copies with the old name: " + oldCopies);
