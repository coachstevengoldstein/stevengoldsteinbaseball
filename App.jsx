
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Helmet } from '@/components/Helmet';
import { Toaster } from '@/components/ui/toaster';
import Navigation from '@/components/Navigation';
import MobileStickyCTA from '@/components/MobileStickyCTA';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Training from '@/pages/Training';
import Contact from '@/pages/Contact';
import Blog from '@/pages/Blog';
import BlogPost from '@/pages/BlogPost';
import LessonsLanding from '@/pages/LessonsLanding';
import ImageUpload from '@/pages/ImageUpload';
import Testimonials from '@/pages/Testimonials';
import NotFound from '@/pages/NotFound';

function App() {
  const defaultImage = "https://assets.zyrosite.com/OjCX9JtYPPwxfpnW/title-y0wSATlc6qXFeBaP.png";
  const defaultTitle = "Coach Steve Baseball - Is Your Player Struggling to Translate Practice to Game Day?";
  const defaultDescription = "Most young hitters work hard but still underperform when it matters. Coach Steve helps players develop the mechanics, approach, and mental game that shows up under pressure.";
  const siteUrl = "https://coachstevenbaseball.com";

  return (
    <Router>
      <Helmet>
        <title>{defaultTitle}</title>
        <meta name="description" content={defaultDescription} />
        
        {/* Open Graph / Facebook */}
        <meta property="og:image" content={defaultImage} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:title" content={defaultTitle} />
        <meta property="og:description" content={defaultDescription} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={siteUrl} />
        <meta name="twitter:title" content={defaultTitle} />
        <meta name="twitter:description" content={defaultDescription} />
        <meta name="twitter:image" content={defaultImage} />
      </Helmet>
      <div className="min-h-screen bg-[#0A1628]">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/training" element={<Training />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/lessons" element={<LessonsLanding />} />
          <Route path="/upload" element={<ImageUpload />} />
          <Route path="*" element={<NotFound />} /> {/* Catch-all route for 404 */}
        </Routes>
        <MobileStickyCTA />
        <Toaster />
      </div>
    </Router>
  );
}

export default App;
