// Q9 (operation 9). The administrator adds two new titles. They have no ratings yet.
// Every run adds the two titles again.
const result = db.titles.insertMany([
  { name: "Night in Astana", releaseYear: 2026, durationMin: 98,
    genres: ["Drama", "Romance"], ratingAvg: 0, ratingCount: 0 },
  { name: "Snow Leopard", releaseYear: 2026, durationMin: 84,
    genres: ["Documentary"], ratingAvg: 0, ratingCount: 0 }
]);
printjson(result);
