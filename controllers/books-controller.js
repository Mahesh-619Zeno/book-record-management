const IssuedBookDTO = require("../dtos/book-dto");
const { UserModel, BookModel } = require("../models");
const mongoose = require("mongoose");

// Get all books
exports.getAllBooks = async (req, res) => {
  try {
    const books = await BookModel.find();

    if (!books || books.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No books found",
      });
    }

    return res.status(200).json({
      success: true,
      data: books,
    });
  } catch (error) {
    console.error("Error fetching books:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Get a single book by ID
exports.getSingleBookById = async (req, res) => {
  const { bookid } = req.params;

  // Validate ID format
  if (!mongoose.Types.ObjectId.isValid(bookid)) {
    return res.status(400).json({
      success: false,
      message: "Invalid book ID format",
    });
  }

  try {
    const book = await BookModel.findById(bookid);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: book,
    });
  } catch (error) {
    console.error("Error fetching book by ID:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Get all issued books
exports.getAllIssuedBooks = async (req, res) => {
  try {
    const usersWithIssuedBooks = await UserModel.find({
      issuedBook: { $exists: true, $ne: null },
    }).populate("issuedBook");

    if (!usersWithIssuedBooks || usersWithIssuedBooks.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No books have been issued yet",
      });
    }

    const issuedBooksData = usersWithIssuedBooks.map(
      (user) => new IssuedBookDTO(user)
    );

    return res.status(200).json({
      success: true,
      data: issuedBooksData,
    });
  } catch (error) {
    console.error("Error fetching issued books:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
