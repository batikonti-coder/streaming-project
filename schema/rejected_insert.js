// Shows that the validator rejects a wrong document: score 15 is greater than 10.
//   mongosh "mongodb://localhost:27017/streaming" schema/rejected_insert.js
try {
  db.ratings.insertOne({
    userId: new ObjectId(),
    titleId: new ObjectId(),
    score: 15,
    createdAt: new Date()
  });
  print("The document was accepted: the validator does not work");
} catch (error) {
  print(error.message);
  print(EJSON.stringify(error.errInfo.details, null, 2));
}
