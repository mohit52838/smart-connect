import { Router } from 'wouter';
import Home from '../Home';

export default function HomeExample() {
  return (
    <Router>
      <Home language="en" />
    </Router>
  );
}
