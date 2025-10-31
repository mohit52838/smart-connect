import { useState } from 'react';
import { Router } from 'wouter';
import Navbar from '../Navbar';

export default function NavbarExample() {
  const [language, setLanguage] = useState<'en' | 'mr'>('en');

  return (
    <Router>
      <Navbar language={language} onLanguageChange={setLanguage} />
    </Router>
  );
}
