import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const products = [
  {
    id: "1",
    name: "Premium Wireless Headphones",
    price: 299.99,
    description: "Experience studio-quality sound with active noise cancellation and 40-hour battery life.",
    category: "Electronics",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "2",
    name: "Minimalist Leather Watch",
    price: 149.50,
    description: "A timeless design featuring genuine Italian leather and scratch-resistant sapphire glass.",
    category: "Accessories",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "3",
    name: "Smart Fitness Tracker",
    price: 79.99,
    description: "Track your steps, heart rate, and sleep patterns with this sleek, waterproof wearable.",
    category: "Electronics",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "4",
    name: "Organic Cotton Hoodie",
    price: 65.00,
    description: "Sustainable comfort in a classic fit. Made from 100% certified organic cotton.",
    category: "Fashion",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "5",
    name: "Professional DSLR Camera",
    price: 1299.00,
    description: "Capture stunning 4K video and high-resolution photos with this versatile full-frame camera.",
    category: "Electronics",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "6",
    name: "Ergonomic Office Chair",
    price: 450.00,
    description: "Adjustable lumbar support and breathable mesh for ultimate comfort during long work hours.",
    category: "Home & Office",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&w=800&q=80"
  }
];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.get("/api/products", (req, res) => {
    const { category } = req.query;
    if (category) {
      return res.json(products.filter(p => p.category === category));
    }
    res.json(products);
  });

  app.get("/api/products/:id", (req, res) => {
    const product = products.find(p => p.id === req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  });

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "AmazeShop API is running" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
