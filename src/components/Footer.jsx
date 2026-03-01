import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-top">
                <span className="footer-l">Portafolio — AJMTECH</span>
                <span className="footer-r">2025</span>
            </div>
            <div className="footer-contact">
                <span className="footer-contact-label">Contacto</span>
                <a href="tel:+51989147467" className="footer-link">989 147 467</a>
                <a href="mailto:jorge_arellano13@outlook.com" className="footer-link">jorge_arellano13@outlook.com</a>
            </div>
        </footer>
    );
}
