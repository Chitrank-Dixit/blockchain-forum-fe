import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import { useUIStore } from './stores/uiStore';
// import { Toaster } from './components/ui/toaster';
import Home from './pages/Home';
import CreatePost from './pages/CreatePost';
import PostDetail from './pages/PostDetail';
import SearchResults from './pages/SearchResults';
import UserProfilePage from './pages/UserProfile';

function App() {
  const isDarkMode = useUIStore((state) => state.isDarkMode);

  return (
    <div className={`min-h-screen bg-background text-foreground ${isDarkMode ? 'dark' : ''}`}>
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/post/:id" element={<PostDetail />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/user/:address" element={<UserProfilePage />} />
          <Route path="*" element={<div className="text-center mt-10">404 - Page Not Found</div>} />
        </Routes>
      </main>
      {/* <Toaster /> */}
    </div>
  );
}

export default App;
