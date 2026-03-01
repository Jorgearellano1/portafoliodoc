import { useState, useCallback } from 'react';
import './ProjectCard.css';

export default function ProjectCard({ project, index }) {
    const images = project.images || [];
    const [currentIndex, setCurrentIndex] = useState(0);
    const hasImages = images.length > 0;

    const number = String(index + 1).padStart(2, '0');
    const delay = 0.05 + index * 0.06;

    const prevImage = useCallback((e) => {
        e.stopPropagation();
        setCurrentIndex((i) => (i > 0 ? i - 1 : images.length - 1));
    }, [images.length]);

    const nextImage = useCallback((e) => {
        e.stopPropagation();
        setCurrentIndex((i) => (i < images.length - 1 ? i + 1 : 0));
    }, [images.length]);

    return (
        <div className="card" style={{ animationDelay: `${delay}s` }}>
            {/* Photo Zone */}
            <div className="card-photo">
                <span className="card-num">{number}</span>

                {hasImages ? (
                    <>
                        <img
                            src={images[currentIndex]}
                            alt={`${project.name} - ${currentIndex + 1}`}
                        />

                        {images.length > 1 && (
                            <>
                                <button className="carousel-arrow carousel-prev" onClick={prevImage} aria-label="Anterior">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="15 18 9 12 15 6" />
                                    </svg>
                                </button>
                                <button className="carousel-arrow carousel-next" onClick={nextImage} aria-label="Siguiente">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="9 18 15 12 9 6" />
                                    </svg>
                                </button>
                                <div className="carousel-dots">
                                    {images.map((_, i) => (
                                        <span
                                            key={i}
                                            className={`carousel-dot ${i === currentIndex ? 'active' : ''}`}
                                            onClick={(e) => { e.stopPropagation(); setCurrentIndex(i); }}
                                        />
                                    ))}
                                </div>
                                <span className="carousel-counter">{currentIndex + 1} / {images.length}</span>
                            </>
                        )}
                    </>
                ) : (
                    <div className="card-photo-empty">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <rect x="3" y="3" width="18" height="18" rx="2" />
                            <circle cx="8.5" cy="8.5" r="1.5" />
                            <path d="M21 15l-5-5L5 21" />
                        </svg>
                        <span>Sin imagen</span>
                    </div>
                )}
            </div>

            {/* Card Body */}
            <div className="card-body">
                <div className="card-top">
                    <h3 className="card-name">{project.name}</h3>
                    <span className="card-type">{project.type}</span>
                </div>

                <div className="field field-desc">
                    <span className="field-label">Descripción</span>
                    <p className="field-text">{project.description}</p>
                </div>

                <div className="fields-row">
                    <div className="field">
                        <span className="field-label">Problema</span>
                        <p className="field-text">{project.problem}</p>
                    </div>
                    <div className="field">
                        <span className="field-label">Solución</span>
                        <p className="field-text">{project.solution}</p>
                    </div>
                    <div className="field">
                        <span className="field-label">Resultado</span>
                        <p className="field-text">{project.result}</p>
                    </div>
                </div>

                <div className="card-stack">
                    {(project.stack || []).map((tag, i) => (
                        <span key={i} className="stack-tag">{tag}</span>
                    ))}
                </div>
            </div>
        </div>
    );
}
