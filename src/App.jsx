import { BrowserRouter, Routes, Route } from 'react-router-dom'

import HomePage      from './pages/HomePage'
import SearchResults from './pages/SearchResults'
import CategoryPage  from './pages/CategoryPage'
import ArtistProfile from './pages/ArtistProfile'
import NotFound      from './pages/NotFound'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"                        element={<HomePage />} />
        <Route path="/search"                  element={<SearchResults />} />
        <Route path="/category/:categoryName"  element={<CategoryPage />} />
        <Route path="/artist/:id"              element={<ArtistProfile />} />
        <Route path="*"                        element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
