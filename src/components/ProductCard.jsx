import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [cursorPos, setCursorPos] = useState({ x: 50, y: 50 });

    const handleMouseMove = (e) => {
        const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - left) / width) * 100;
        const y = ((e.clientY - top) / height) * 100;
        setCursorPos({ x, y });
    };

    const isSoldOut = product.stock === 0;

    return (
        <div
            style={{
                marginBottom: '2rem',
                breakInside: 'avoid',
                position: 'relative' // For badge positioning if needed outside
            }}
        >
            <div
                style={{
                    position: 'relative',
                    overflow: 'hidden',
                    borderRadius: '2px',
                    cursor: isSoldOut ? 'not-allowed' : 'crosshair'
                }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onMouseMove={handleMouseMove}
            >
                {isSoldOut && (
                    <div style={{
                        position: 'absolute',
                        top: '10px',
                        left: '10px',
                        background: '#2c2c2c',
                        color: '#fff',
                        padding: '4px 12px',
                        fontSize: '0.75rem',
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        zIndex: 10
                    }}>
                        Sold Out
                    </div>
                )}

                <motion.img
                    src={product.image}
                    alt={product.name}
                    style={{
                        width: '100%',
                        display: 'block',
                        filter: isSoldOut ? 'grayscale(100%) opacity(0.8)' : 'none',
                        transformOrigin: `${cursorPos.x}% ${cursorPos.y}%`,
                    }}
                    animate={{
                        scale: isHovered && !isSoldOut ? 2 : 1
                    }}
                    transition={{
                        type: 'tween',
                        ease: 'linear',
                        duration: 0.1 // Fast response for mouse tracking
                    }}
                />

                {!isSoldOut && isHovered && (
                    <div style={{
                        position: 'absolute',
                        bottom: '10px',
                        right: '10px',
                        background: 'rgba(255,255,255,0.8)',
                        padding: '4px 8px',
                        fontSize: '0.7rem',
                        pointerEvents: 'none',
                        color: '#2c2c2c'
                    }}>
                        Zoom Mode
                    </div>
                )}
            </div>

            <div style={{ marginTop: '1rem' }}>
                <h3 style={{
                    fontSize: '1.2rem',
                    fontFamily: 'var(--font-heading)',
                    marginBottom: '0.2rem',
                    color: isSoldOut ? 'var(--text-muted)' : 'var(--text-main)'
                }}>
                    {product.name}
                </h3>
                <p style={{
                    fontSize: '0.9rem',
                    color: 'var(--accent-primary)',
                    fontWeight: '700'
                }}>
                    ${product.price.toFixed(2)}
                </p>
            </div>
        </div>
    );
};

export default ProductCard;
