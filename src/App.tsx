import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import NotFoundPage from './pages/NotFoundPage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/soveværelse" element={<CategoryPage categoryId="soveværelse" />} />
            <Route path="/stue" element={<CategoryPage categoryId="stue" />} />
            <Route path="/køkken" element={<CategoryPage categoryId="køkken" />} />
            <Route path="/badeværelse" element={<CategoryPage categoryId="badeværelse" />} />
            <Route path="/kontor" element={<CategoryPage categoryId="kontor" />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
