import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section style={{
            minHeight: '80vh',
            display: 'flex',
            alignItems: 'center',
            borderBottom: '1px solid rgba(0,0,0,0.05)',
            overflow: 'hidden'
        }}>
            <div className="container" style={{ display: 'flex', flexWrap: 'wrap', width: '100%', height: '100%' }}>

                {/* Left: Text */}
                <div style={{
                    flex: '1 1 400px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    padding: '2rem'
                }}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <span style={{
                            textTransform: 'uppercase',
                            letterSpacing: '2px',
                            fontSize: '0.9rem',
                            color: 'var(--accent-primary)',
                            marginBottom: '1rem',
                            display: 'block'
                        }}>
                            Est. 1995
                        </span>
                        <h1 style={{
                            fontSize: '4rem',
                            marginBottom: '1.5rem',
                            color: 'var(--text-main)',
                            lineHeight: 1.1
                        }}>
                            Handmade <br />
                            <span style={{ fontStyle: 'italic', color: 'var(--accent-secondary)' }}>Scrap Quilts</span> <br />
                            by Sue.
                        </h1>
                        <p style={{
                            fontSize: '1.1rem',
                            color: 'var(--text-muted)',
                            maxWidth: '400px',
                            marginBottom: '3rem'
                        }}>
                            Giving new life to vintage fabrics, one stitch at a time. Each quilt is a unique patchwork of memories, made to be loved and used.
                        </p>
                        <a href="#shop" style={{
                            display: 'inline-block',
                            padding: '1rem 2.5rem',
                            backgroundColor: 'var(--accent-primary)',
                            color: '#fff',
                            fontSize: '0.9rem',
                            letterSpacing: '1px',
                            textTransform: 'uppercase'
                        }}>
                            View Collection
                        </a>
                    </motion.div>
                </div>

                {/* Right: Image */}
                <div style={{
                    flex: '1 1 400px',
                    position: 'relative',
                    minHeight: '400px'
                }}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        style={{
                            width: '100%',
                            height: '100%',
                            position: 'relative',
                            overflow: 'hidden'
                            // Mask or border radius could make it softer? maybe not for "modern".
                        }}
                    >
                        <img
                            src="https://images.unsplash.com/photo-1541614925805-55276e5d8520?q=80&w=1000&auto=format&fit=crop"
                            alt="Sue stitching in her sewing room"
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                objectPosition: 'center'
                            }}
                        />
                        {/* Overlay or decorative element? */}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
