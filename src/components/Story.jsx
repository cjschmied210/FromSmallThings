import React from 'react';
import { Heart } from 'lucide-react';

const Story = () => {
    return (
        <section id="story" className="section-padding" style={{ backgroundColor: 'var(--bg-color)', textAlign: 'center' }}>
            <div className="container" style={{ maxWidth: '800px' }}>
                <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'center' }}>
                    <Heart size={32} color="var(--accent-red)" strokeWidth={1.5} fill="rgba(205, 92, 92, 0.1)" />
                </div>

                <h2 style={{ fontSize: '3rem', marginBottom: '2rem', fontFamily: 'var(--font-heading)' }}>
                    30 Years of Stitching
                </h2>

                <div style={{ fontSize: '1.2rem', color: 'var(--text-muted)', lineHeight: '1.8' }}>
                    <p style={{ marginBottom: '1.5rem' }}>
                        It started with a basket of fabric scraps from my mother's sewing room.
                        I learned early on that even the smallest piece of cloth holds a story, a memory,
                        or a promise of warmth.
                    </p>
                    <p style={{ marginBottom: '1.5rem' }}>
                        From Small Things isn't just a shop; it's a celebration of the slow, rhythmic art of quilting.
                        Every quilt I make is hand-pieced and machine-quilted in my home studio,
                        designed to be washed, used, and loved for generations.
                    </p>
                    <p>
                        Whether it's a cold winter night or a picnic in the park, I hope these quilts
                        bring a little bit of comfort to your corner of the world.
                    </p>
                </div>

                <div style={{ marginTop: '3rem' }}>
                    <img
                        src="https://placehold.co/100x100/2c2c2c/fff?text=Sue"
                        alt="Signature"
                        style={{ margin: '0 auto', borderRadius: '50%', border: '1px solid var(--accent-primary)' }}
                    />
                    <p style={{ marginTop: '1rem', fontStyle: 'italic', fontFamily: 'var(--font-heading)' }}>- Sue</p>
                </div>
            </div>
        </section>
    );
};

export default Story;
