import { Routes, Route } from "react-router-dom"
import Header from "./component/header/header"
import HomePage from "./page/HomePage/HomePage"
import SearchPage from "./page/SearchPage/SearchPage"
import MangaDetailPage from "./page/MangaDetailPage/MangaDetailPage"
import LoginPage from "./page/LoginPage/LoginPage"
import RegisterPage from "./page/RegisterPage/RegisterPage"
import MangaReaderPage from "./page/MangaReaderPage/MangaReaderPage"

function App() {
  return (
    <div className="app">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/manga/:slug" element={<MangaDetailPage />} />
        <Route path="/manga/:slug/chapter/:chapterId" element={<MangaReaderPage />} />
          <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </div>
  )
}

export default App
