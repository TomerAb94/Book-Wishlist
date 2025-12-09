
 export type Book = {
  id: string
  title: string
  author: string
  description: string
  rating: Rating
  price: number
  isChecked: boolean
}

export type Rating = 1 | 2 | 3 | 4 | 5