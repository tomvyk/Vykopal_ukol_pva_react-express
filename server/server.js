const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

//Middleware - umozni komunikaci mezi frontendem a backendem
app.use(cors());
app.use(express.json());

// --- DATABÁZE PRODUKTŮ (Uložená v paměti serveru) ---
let products = [
    { id: 1, name: 'Notebook Pro', price: 25000, category: 'Elektronika', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400' },
    { id: 2, name: 'Káva Arabica', price: 150, category: 'Potraviny', image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400' },
    { id: 3, name: 'Bezdrátová Myš', price: 800, category: 'Elektronika', image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400' },
    { id: 4, name: 'Monitor 24"', price: 4500, category: 'Elektronika', image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400' },
    { id: 5, name: 'Klávesnice Mech', price: 2200, category: 'Elektronika', image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400' },
    { id: 6, name: 'Sluchátka', price: 3500, category: 'Elektronika', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400' },
    { id: 7, name: 'Smartphone', price: 12000, category: 'Elektronika', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400' },
    { id: 8, name: 'Čaj Earl Grey', price: 120, category: 'Potraviny', image: 'https://images.unsplash.com/photo-1594631252845-29fc458631b6?w=400' },
    { id: 9, name: 'Čokoláda 80%', price: 65, category: 'Potraviny', image: 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=400' },
    { id: 10, name: 'Batoh na ntb', price: 1200, category: 'Ostatní', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400' },
    { id: 11, name: 'Externí Disk', price: 1800, category: 'Elektronika', image: 'https://images.unsplash.com/photo-1531065063073-ec67b864a781?w=400' },
    { id: 12, name: 'Webkamera', price: 1500, category: 'Elektronika', image: 'https://images.unsplash.com/photo-1588508065123-287b28e013da?w=400' },
    { id: 13, name: 'Podložka pod myš', price: 400, category: 'Elektronika', image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400' },
    { id: 14, name: 'USB-C Hub', price: 900, category: 'Elektronika', image: 'https://images.unsplash.com/photo-1563212049-57352345e656?w=400' },
    { id: 15, name: 'Reproduktory', price: 2500, category: 'Elektronika', image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400' },
    { id: 16, name: 'Powerbanka', price: 750, category: 'Elektronika', image: 'https://images.unsplash.com/photo-1609091839697-5c15cb2157a6?w=400' },
    { id: 17, name: 'Kabel HDMI', price: 250, category: 'Elektronika', image: 'https://images.unsplash.com/photo-1620000617482-821324eb9a14?w=400' },
    { id: 18, name: 'Láhev na vodu', price: 350, category: 'Ostatní', image: 'https://images.unsplash.com/photo-1602143303410-7199d121c752?w=400' },
    { id: 19, name: 'Stolní lampa', price: 850, category: 'Ostatní', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400' },
    { id: 20, name: 'Židle herní', price: 4500, category: 'Ostatní', image: 'https://images.unsplash.com/photo-1598550476439-6847785fce66?w=400' }
];

// --- ENDPOINTY (API CESTY) ---

// 1. Získání všech produktů (READ)
app.get('/api/products', (req, res) => {
    // Vrátí aktuální pole produktů ve formátu JSON
    res.json(products);
});

// 2. Přidání nového produktu (CREATE)
app.post('/api/products', (req, res) => {
    // Vytvoříme nový objekt produktu, ID generujeme pomocí času
    const newProduct = {
        id: Date.now(),
        name: req.body.name,
        price: req.body.price,
        category: req.body.category || 'Ostatní',
        image: req.body.image || 'https://via.placeholder.com/400'
    };
    products.push(newProduct); // Přidáme do pole
    res.status(201).json(newProduct); // Odpovíme s kódem 201 (Vytvořeno)
});

// 3. Smazání produktu podle ID (DELETE)
app.delete('/api/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    // Odfiltrujeme produkt, který má shodné ID
    products = products.filter(p => p.id !== id);
    res.status(204).send(); // Status 204 znamená "Úspěch, ale neposílám žádný text"
});

// 4. Úprava produktu (UPDATE)
app.put('/api/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = products.findIndex(p => p.id === id);

    if (index !== -1) {
        // Pokud produkt existuje, nahradíme jeho data novými z požadavku
        products[index] = { ...products[index], ...req.body };
        res.json(products[index]);
    } else {
        res.status(404).json({ message: "Produkt nebyl nalezen" });
    }
});

// Spuštění serveru
app.listen(PORT, () => {
    console.log(`Backend server běží na http://localhost:${PORT}`);
    console.log('Seznam produktů je připraven.');
});
