import { Router } from "express";
import { getDb } from "./mongo";
import { ObjectId } from "mongodb";

const router = Router();
const collection = () => getDb().collection("practica2");

//Obtener todos los libros
router.get("/", async (req, res) => {
  try {
    const page = Number(req.query?.page) || 1;
    const limit = Number(req.query?.limit) || 3;
    const skip = (page - 1) * limit;
    const books = await collection().find().skip(skip).limit(limit).toArray();
    res.json({
      info: {
        page: page,
        numberOfBooksInPage: limit,
      },
      result: books,
    });
  } catch (err) {
    res.status(404).json(err);
  }
});

//Obtener un libro
router.get("/:id", async (req, res) => {
  const bookID = req.params.id;
  if (bookID.length == 24) {
    const bookIDSearch = await collection().findOne({
      _id: new ObjectId(bookID),
    });
    bookIDSearch
      ? res.json(bookIDSearch)
      : res.status(404).json({ message: "A book with this ID does not exist" });
  } else {
    res
      .status(404)
      .json({ message: "ID has incorrect length" });
  }
});

//Crear un libro
router.post(`/`, async (req, res) => {
  try {
    const title = req.body?.title;
    const author = req.body?.author;
    const pages = req.body?.pages;
    if (
      title && author && pages &&
      typeof title === "string" &&
      typeof author === "string" &&
      typeof pages === "number"
    ) {
      const result = await collection().insertOne(req.body);
      const MongoID = result.insertedId;
      const newBook = await collection().findOne({ _id: MongoID });
      res.status(201).json(newBook);
    } else {
      res.status(400).json({ message: "Invalid input body" });
    }
  } catch (err) {
    res.status(400).json(err);
  }
});

// Actualizar un libro
router.put("/:id", async (req, res) => {
  try {
    const result = await collection().updateOne(
      { _id: new ObjectId(req.params?.id) },
      { $set: req.body }
    );
    res.json(result);
  } catch (err) {
    res.status(404).json(err);
  }
});

// Eliminar un libro
router.delete("/:id", async (req, res) => {
  try {
    const result = await collection().deleteOne({
      _id: new ObjectId(req.params?.id),
    });
    res.json({ result });
  } catch (err) {
    res.status(404).json(err);
  }
});


export default router;