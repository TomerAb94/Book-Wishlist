import type { Book } from "../types/book"

export function BookDetails({ book }: { book: Book | null }) {

  if (!book) {
    return <div>Loading...</div>
  }

  return (
    <div>
      <h2>{book.title}</h2>
      <p>Author: {book.author}</p>
      <p>Description: {book.description}</p>
      <p>Rating: {book.rating} stars</p>
      <p>Price: ${book.price.toFixed(2)}</p>
    </div>
  )
}