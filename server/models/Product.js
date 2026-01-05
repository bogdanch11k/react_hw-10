import mongoose from "mongoose";

/**
 * Схема товару для MongoDB
 * Містить всі необхідні поля для комп'ютерних комплектуючих
 */
const productSchema = new mongoose.Schema(
    {
        // Назва товару
        title: {
            type: String,
            required: [true, "Назва товару обов'язкова"],
            trim: true,
        },
        // Категорія товару (фіксовані значення)
        category: {
            type: String,
            required: [true, "Категорія обов'язкова"],
            enum: ["Процесори", "Відеокарти", "Материнські плати", "Блоки живлення"],
        },
        // Опис товару
        description: {
            type: String,
            required: [true, "Опис обов'язковий"],
            trim: true,
        },
        // Ціна товару (в гривнях)
        price: {
            type: Number,
            required: [true, "Ціна обов'язкова"],
            min: [1, "Ціна повинна бути мінімум 1 грн"],
        },
        // Знижка (у відсотках: 0-99)
        discount: {
            type: Number,
            default: 0,
            min: [0, "Знижка не може бути меншою за 0%"],
            max: [99, "Знижка не може бути більшою за 99%"],
        },
        // Кількість на складі
        stock: {
            type: Number,
            required: [true, "Кількість на складі обов'язкова"],
            min: [0, "Кількість не може бути від'ємною"],
            default: 0,
        },
        // URL зображення товару
        image: {
            type: String,
            required: [true, "Зображення обов'язкове"],
            validate: {
                validator: function (v) {
                    // Дозволяємо будь-який URL що починається з http:// або https://
                    return /^https?:\/\/.+/i.test(v);
                },
                message: "Невірний формат URL зображення",
            },
        },
    },
    {
        // Автоматично додає createdAt та updatedAt
        timestamps: true,
    }
);

/**
 * Віртуальне поле для розрахунку ціни зі знижкою
 */
productSchema.virtual("finalPrice").get(function () {
    if (this.discount > 0) {
        return Math.round(this.price * (1 - this.discount / 100));
    }
    return this.price;
});

/**
 * Віртуальне поле для перевірки наявності на складі
 */
productSchema.virtual("inStock").get(function () {
    return this.stock > 0;
});

// Включити віртуальні поля при конвертації в JSON
productSchema.set("toJSON", { virtuals: true });
productSchema.set("toObject", { virtuals: true });

const Product = mongoose.model("Product", productSchema);

export default Product;