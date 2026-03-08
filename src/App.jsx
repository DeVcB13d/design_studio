import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Wardrobes from './pages/Wardrobes';

function App() {
    const [currentPath, setCurrentPath] = useState(window.location.hash);

    useEffect(() => {
        const onHashChange = () => {
            setCurrentPath(window.location.hash);
            // Scroll to top when changing actual pages
            if (window.location.hash === '#wardrobes' || window.location.hash === '#' || window.location.hash === '') {
                window.scrollTo(0, 0);
            }
        };
        window.addEventListener('hashchange', onHashChange);
        return () => window.removeEventListener('hashchange', onHashChange);
    }, []);

    const renderPage = () => {
        if (currentPath === '#wardrobes') {
            return <Wardrobes />;
        }
        return <Home />;
    };

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar currentPath={currentPath} />
            <main className="flex-grow">
                {renderPage()}
            </main>
            <Footer />
        </div>
    );
}

export default App;
