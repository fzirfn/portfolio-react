import About from '@/components/portfolio/About';
import Contact from '@/components/portfolio/Contact';
import Experience from '@/components/portfolio/Experience';
import Hero from '@/components/portfolio/Hero';
import Projects from '@/components/portfolio/Projects';
import PortfolioLayout from '@/layouts/PortfolioLayout';

export default function App() {
    return (
        <PortfolioLayout>
            <Hero />
            <About />
            <Experience />
            <Projects />
            <Contact />
        </PortfolioLayout>
    );
}
