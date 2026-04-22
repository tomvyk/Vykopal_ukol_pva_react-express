import './App.css';
import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
    const [products, setProducts] = useState([]);
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('Elektronika');
    const [filter, setFilter] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('Vše');
    const [isAdmin, setIsAdmin] = useState(false);

    const fetchProducts = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/products');
            setProducts(res.data);
        } catch (err) {
            console.error("Chyba při načítání:", err);
        }
    };

    useEffect(() => {//pouziva se pri pridani nebo nacteni stranky nacita posilana data
        fetchProducts();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();//aby se nenacitala cela stranka ale pouze produkty pres fetch nad timhle
        if (!name || !price) return alert("Vyplňte údaje!");
        await axios.post('http://localhost:5000/api/products', {
            name,
            price: Number(price),
            category: category,
            image: 'https://via.placeholder.com/150'
        });
        setName(''); setPrice('');
        fetchProducts();
    };

    const deleteProduct = async (id) => {
        if(window.confirm("Smazat tento produkt?")) {
            await axios.delete(`http://localhost:5000/api/products/${id}`);
            fetchProducts();
        }
    };

    // Dynamické získání unikátních kategorií ze seznamu produktů
    const allCategories = ['Vše', ...new Set(products.map(p => p.category))];//pres new set vymaze duplikaty a vybere produkty ze vsech kategorii

    // Vylepšené filtrování (podle jména A ZÁROVEŇ podle kategorie)
    const filteredProducts = products.filter(p => {
        const matchName = p.name.toLowerCase().includes(filter.toLowerCase());
        const matchCategory = selectedCategory === 'Vše' || p.category === selectedCategory;
        return matchName && matchCategory;//zarizuje aby filtrace kontrolovala oba prametryy
    });

    return (
        <div className="app-wrapper">
            <header className="navbar">
                <div className="logo">🛒 MojeSkladovka</div>
                <button
                    className={`btn-admin-toggle ${isAdmin ? 'active' : ''}`}
                    onClick={() => setIsAdmin(!isAdmin)}//nastavi na kliknuti promenou admin na tru
                >
                    {isAdmin ? 'Odejít z Adminu' : 'Admin Režim'}
                </button>
            </header>

            <main className="container">
                <h1 className="title">Nabídka produktů</h1>

                {isAdmin && (//pokud je admin true zobrazi se tato tabulka
                    <div className="form-card">
                        <h3>Přidat nový produkt</h3>
                        <form onSubmit={handleSubmit}>
                            <input className="input-field" placeholder="Název" value={name} onChange={e => setName(e.target.value)} />
                            <input className="input-field" placeholder="Cena" type="number" value={price} onChange={e => setPrice(e.target.value)} />
                            {/* Nový výběr kategorie ve formuláři */}
                            <select className="input-field" value={category} onChange={e => setCategory(e.target.value)}>
                                <option value="Elektronika">Elektronika</option>
                                <option value="Potraviny">Potraviny</option>
                                <option value="Ostatní">Ostatní</option>
                            </select>
                            <button className="btn-add" type="submit">Přidat do databáze</button>
                        </form>
                    </div>
                )}

                <input
                    className="filter-field"
                    placeholder="🔍 Hledat produkt podle názvu..."
                    value={filter}
                    onChange={e => setFilter(e.target.value)}
                />

                {/* FILTR KATEGORIÍ (Tlačítka) */}
                <div className="category-filter">
                    {allCategories.map(cat => (
                        <button
                            key={cat}
                            className={`btn-category ${selectedCategory === cat ? 'active' : ''}`}
                            onClick={() => setSelectedCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* MŘÍŽKA PRODUKTŮ */}
                <div className="product-grid">
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map(p => (
                            <div key={p.id} className="product-card">
                                <img src={p.image || 'https://via.placeholder.com/150'} alt={p.name} className="product-img" />
                                <div className="product-info">
                                    {/* Zobrazení štítku kategorie na kartě */}
                                    <span className="category-badge">{p.category}</span>
                                    <strong>{p.name}</strong>
                                    <span className="price">{p.price} Kč</span>
                                </div>
                                {isAdmin && (
                                    <button className="btn-delete" onClick={() => deleteProduct(p.id)}>Smazat</button>
                                )}
                            </div>
                        ))
                    ) : (
                        <p className="no-results">Žádné produkty nebyly nalezeny.</p>
                    )}
                </div>
            </main>

            <footer className="footer">
                <p>&copy; 2026 - Školní projekt Product Manager/Autoři: Tomáš Vykopal a Gemini</p>
                <p>Technologie: React, Express, Node.js</p>
            </footer>
        </div>
    );
}

export default App;