import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from './components/ui/sonner';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { IssueDetail } from './pages/IssueDetail';
import { PostIssue } from './pages/PostIssue';
import { Categories } from './pages/Categories';
import { About } from './pages/About';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-neutral-50 flex flex-col">
        <Header />
        <main
          id="main-content"
          className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-12"
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/issue/:id" element={<IssueDetail />} />
            <Route path="/post" element={<PostIssue />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
        <Toaster position="top-right" />
      </div>
    </Router>
  );
}
