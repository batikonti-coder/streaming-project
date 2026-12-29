# Movie Streaming Service – MongoDB

Topic 6. Team: Bogdat Batyrkhan, Alikh, Mansur.

## Tools

- MongoDB Community Server 8.x or newer
- mongosh
- MongoDB Database Tools (`mongoimport`)
- Node.js

Run `mongosh --version`, `mongoimport --version` and `node --version` to check them.

## Build the database from zero

Run all commands from the root folder of the repository.

0. Delete the old database, if there is one:

```
mongosh "mongodb://localhost:27017/streaming" --eval "db.dropDatabase()"
```

1. Create the collections with validators:

```
mongosh "mongodb://localhost:27017/streaming" schema/create_collections.js
```

2. Copy `.env.example` to `.env`, install the packages and generate the data:

```
npm install
node data/generate.js
```

3. Load the data. `watch_history` is loaded with `mongoimport`, the other collections with `insertMany`:

```
node --env-file=.env data/insert_many.js
mongoimport --uri "mongodb://localhost:27017/streaming" --collection watch_history --file data/watch_history.json --jsonArray
```

4. Check that every reference points to an existing document:

```
mongosh "mongodb://localhost:27017/streaming" data/check_references.js
```

## Run

One query:

```
mongosh "mongodb://localhost:27017/streaming" queries/midterm/q01.js
```

A document that the validator rejects:

```
mongosh "mongodb://localhost:27017/streaming" schema/rejected_insert.js
```

The application script (one read and one write):

```
node --env-file=.env app/index.js
```
