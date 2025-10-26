import { useState } from 'react'
import './App.css'
import BookCard from './components/BookCard'
import AddBookModal from './components/AddBookModal'
import booksData from '../data/books.json'

function App() {
  // Start with no books - empty array
  const [books, setBooks] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleAddBook = () => {
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  const handleSubmitBook = (bookData) => {
    // Add the new book to the list with selected property set to false
    const newBook = {
      ...bookData,
      selected: false,
      isbn13: Date.now().toString() // Generate a simple ID for new books
    }
    setBooks(prev => [...prev, newBook])
  }

  const handleBookSelect = (isbn13) => {
    setBooks(prev => prev.map(book => ({
      ...book,
      selected: book.isbn13 === isbn13 ? !book.selected : false
    })))
  }

  const handleDeleteSelected = () => {
    setBooks(prev => prev.filter(book => !book.selected))
  }

  const handleUpdateSelected = () => {
    // No-op for now as requested
    console.log('Update functionality not implemented yet')
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1 className="app-title">Donald's Book Catalog</h1>
      </header>

      <main className="content">
        <div className="main-layout">
          <div className="add-button-column">
            <button 
              className="book-card add-card" 
              aria-label="Add a new book"
              onClick={handleAddBook}
            >
              <span className="add-symbol">+</span>
              <span className="add-text">Add</span>
            </button>
            <button 
              className="action-button update-button" 
              aria-label="Update selected book"
              onClick={handleUpdateSelected}
            >
              EDIT
            </button>
            <button 
              className="action-button delete-button" 
              aria-label="Delete selected book"
              onClick={handleDeleteSelected}
            >
              DELETE
            </button>
          </div>
          <div className="book-grid">
            {books.map((b) => (
              <BookCard
                key={b.isbn13}
                imageSrc={b.image}
                title={b.title}
                price={b.price}
                detailsUrl={b.url}
                isSelected={b.selected}
                onSelect={() => handleBookSelect(b.isbn13)}
              />
            ))}
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <small>© {new Date().getFullYear()} Donald's Book Catalog. No rights reserved.</small>
      </footer>

      <AddBookModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmitBook}
      />
    </div>
  )
}

export default App
