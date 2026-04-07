import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import './styles/variables.css';
import './styles/global.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<div>Homepage placeholder</div>} />
          <Route path="products" element={<div>Products placeholder</div>} />
          <Route path="build" element={<div>Build placeholder</div>} />
          <Route path="collaborate" element={<div>Collaborate placeholder</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
