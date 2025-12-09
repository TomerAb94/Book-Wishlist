
import type { Book } from "../../types/book"

const books: Book[] = [
  {
    id: "a1b2c3d4",
    title: "The Midnight Library",
    author: "Matt Haig",
    description: "A woman gets a chance to revisit her life decisions in a library between life and death.",
    rating: 5,
    price: 15.99,
    isChecked: true,
  },
  {
    id: "e5f6g7h8",
    title: "Where the Crawdads Sing",
    author: "Delia Owens",
    description: "A haunting tale about an abandoned girl who raises herself in the marshlands.",
    rating: 4,
    price: 12.50,
    isChecked: false,
  },
  {
    id: "i9j0k1l2",
    title: "Project Hail Mary",
    author: "Andy Weir",
    description: "An astronaut wakes up with amnesia and must save Earth from an astronomical crisis.",
    rating: 5,
    price: 18.75,
    isChecked: true,
  },
  {
    id: "m3n4o5p6",
    title: "Educated: A Memoir",
    author: "Tara Westover",
    description: "A powerful memoir about a young woman who, kept out of school by her survivalist family, pursues education.",
    rating: 4,
    price: 10.99,
    isChecked: true,
  },
  {
    id: "q7r8s9t0",
    title: "Circe",
    author: "Madeline Miller",
    description: "The story of the mythological sorceress Circe, daughter of Helios, banished to a solitary island.",
    rating: 4,
    price: 14.25,
    isChecked: false,
  },
  {
    id: "u1v2w3x4",
    title: "Sapiens: A Brief History of Humankind",
    author: "Yuval Noah Harari",
    description: "A sweeping history of the human race, exploring how our species came to dominate the planet.",
    rating: 5,
    price: 22.00,
    isChecked: false,
  },
  {
    id: "y5z6a7b8",
    title: "The Vanishing Half",
    author: "Brit Bennett",
    description: "Identical twin sisters choose vastly different lives, one passing as white, the other marrying a dark-skinned man.",
    rating: 3,
    price: 13.50,
    isChecked: true,
  },
  {
    id: "c9d0e1f2",
    title: "A Gentleman in Moscow",
    author: "Amor Towles",
    description: "A count is sentenced to house arrest in a luxurious hotel for the rest of his life.",
    rating: 5,
    price: 16.50,
    isChecked: false,
  },
  {
    id: "g3h4i5j6",
    title: "Little Fires Everywhere",
    author: "Celeste Ng",
    description: "A perfect town is upended by the arrival of a mysterious mother and daughter.",
    rating: 3,
    price: 11.99,
    isChecked: true,
  },
  {
    id: "k7l8m9n0",
    title: "Dune",
    author: "Frank Herbert",
    description: "A complex science fiction epic about politics, religion, ecology, and human evolution on a desert planet.",
    rating: 5,
    price: 19.95,
    isChecked: true,
  },
]

export function getBooks(): Book[] {  
  return books
}