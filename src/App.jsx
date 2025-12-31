import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import Story from './components/Story';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <ProductGrid />
        <Story />
      </main>

      <footer style={{
        padding: '3rem 0',
        textAlign: 'center',
        backgroundColor: '#f5f3f0', // Slightly darker than warm white
        color: 'var(--text-muted)',
        fontSize: '0.9rem'
      }}>
        <div className="container">
          <p style={{ marginBottom: '1rem' }}>&copy; {new Date().getFullYear()} From Small Things. All rights reserved.</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
            <a href="#">Instagram</a>
            <a href="#">Pinterest</a>
            <a href="#">Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
