import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";
import { seedProducts } from "./data/seedData.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ============================================
// MIDDLEWARE
// ============================================
app.use(cors());
app.use(express.json());

// ============================================
// MONGODB CONNECTION
// ============================================
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("✅ MongoDB підключено");
        // Автоматичне наповнення БД при першому запуску
        seedDatabase();
    })
    .catch((err) => console.error("❌ Помилка підключення до MongoDB:", err));

// ============================================
// SEED DATABASE (наповнення початковими даними)
// ============================================
const seedDatabase = async () => {
    try {
        const count = await Product.countDocuments();
        // Якщо база порожня, додаємо початкові товари
        if (count === 0) {
            await Product.insertMany(seedProducts);
            console.log("🌱 База даних наповнена початковими товарами");
        }
    } catch (err) {
        console.error("❌ Помилка при наповненні БД:", err.message);
    }
};

// ============================================
// ROUTES - CRUD для товарів
// ============================================

/**
 * GET /api/products
 * Отримати всі товари (з можливістю фільтрації по категорії)
 */
app.get("/api/products", async (req, res) => {
    try {
        const { category } = req.query;

        // Якщо передана категорія, фільтруємо
        const filter = category ? { category } : {};

        const products = await Product.find(filter).sort({ createdAt: -1 });
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: "Помилка отримання товарів", error: err.message });
    }
});

/**
 * GET /api/products/:id
 * Отримати конкретний товар за ID
 */
app.get("/api/products/:id", async (req, res) => {
    const { id } = req.params;

    try {
        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({ message: "Товар не знайдено" });
        }

        res.json(product);
    } catch (err) {
        res.status(400).json({ message: "Невірний ID товару", error: err.message });
    }
});

/**
 * POST /api/products
 * Створити новий товар (тільки для адміна)
 */
app.post("/api/products", async (req, res) => {
    const { title, category, description, price, discount, stock, image } = req.body;

    try {
        // Валідація даних
        if (!title || !category || !description || !price || image === undefined) {
            return res.status(400).json({
                message: "Всі обов'язкові поля повинні бути заповнені"
            });
        }

        // Перевірка валідності знижки
        if (discount && (discount < 0 || discount >= 100)) {
            return res.status(400).json({
                message: "Знижка повинна бути від 0% до 99%"
            });
        }

        // Створення нового товару
        const newProduct = new Product({
            title,
            category,
            description,
            price,
            discount: discount || 0,
            stock: stock || 0,
            image,
        });

        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct);
    } catch (err) {
        res.status(400).json({
            message: "Помилка створення товару",
            error: err.message
        });
    }
});

/**
 * PATCH /api/products/:id
 * Оновити товар (тільки для адміна)
 */
app.patch("/api/products/:id", async (req, res) => {
    const { id } = req.params;
    const { title, category, description, price, discount, stock, image } = req.body;

    try {
        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({ message: "Товар не знайдено" });
        }

        // Оновлення полів, якщо вони передані
        if (title) product.title = title;
        if (category) product.category = category;
        if (description) product.description = description;
        if (price !== undefined) product.price = price;
        if (discount !== undefined) {
            if (discount < 0 || discount >= 100) {
                return res.status(400).json({
                    message: "Знижка повинна бути від 0% до 99%"
                });
            }
            product.discount = discount;
        }
        if (stock !== undefined) product.stock = stock;
        if (image) product.image = image;

        const updatedProduct = await product.save();
        res.json(updatedProduct);
    } catch (err) {
        res.status(400).json({
            message: "Помилка оновлення товару",
            error: err.message
        });
    }
});

/**
 * DELETE /api/products/:id
 * Видалити товар (тільки для адміна)
 */
app.delete("/api/products/:id", async (req, res) => {
    const { id } = req.params;

    try {
        const product = await Product.findByIdAndDelete(id);

        if (!product) {
            return res.status(404).json({ message: "Товар не знайдено" });
        }

        res.json({
            message: "Товар успішно видалено",
            product
        });
    } catch (err) {
        res.status(500).json({
            message: "Помилка видалення товару",
            error: err.message
        });
    }
});

/**
 * GET /api/categories
 * Отримати список всіх доступних категорій
 */
app.get("/api/categories", (req, res) => {
    const categories = ["Процесори", "Відеокарти", "Материнські плати", "Блоки живлення"];
    res.json(categories);
});

// ============================================
// ЗАПУСК СЕРВЕРА
// ============================================
app.listen(PORT, () => {
    console.log(`🚀 Сервер запущено на http://localhost:${PORT}`);
});
