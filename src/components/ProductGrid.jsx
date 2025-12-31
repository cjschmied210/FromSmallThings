import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import productsData from '../data/products.json';

const ProductGrid = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        // Simulate loading
        setProducts(productsData);
    }, []);

    return (
        <section id="shop" className="section-padding" style={{ backgroundColor: '#fff' }}>
            <div className="container">
                <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>The Patchwork</h2>
                    <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--text-muted)' }}>
                        One-of-a-kind pieces, stitched with intention. Browse the collection below.
                    </p>
                </div>

                <div className="masonry-grid">
                    {products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>

            <style>{`
        .masonry-grid {
          column-count: 1;
          column-gap: 2rem;
        }
        @media (min-width: 640px) {
          .masonry-grid {
            column-count: 2;
          }
        }
        @media (min-width: 1024px) {
          .masonry-grid {
            column-count: 3;
          }
        }
      `}</style>
        </section>
    );
};

export default ProductGrid;
