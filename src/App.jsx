import './App.css';
import Header from './components/Header.jsx';
import ProductList from './components/ProductList.jsx';
import { products } from './data/products.js';

function App() {
  return (
    <div className="app">
      <Header />
      <main className="app-main">
        <ProductList products={products} />
      </main>
    </div>
  );
}

export default App;
