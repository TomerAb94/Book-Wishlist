import { useEffect, useState } from 'react'

import { BookDetails } from '../components/BookDetails.tsx'
import { BookList } from '../components/BookList.tsx'
import { getBooks } from '../services/book/book.service.local.ts'

import type { Book } from '../types/book.ts'

export function BookIndex() {
  const [book, setBook] = useState<Book | null>(null)

  useEffect(() => {
    const books: Book[] = getBooks()
    console.log(books[0])
    setBook(books[0])
  }, [])

  return (
    <section className="main-container">
      <div>
      <BookDetails book={book} />
      </div>
      <BookList />
    </section>
  )
}
