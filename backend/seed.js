const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Shop = require('./models/Shop');
const Product = require('./models/Product');

dotenv.config();

const users = [
    {
        name: 'Admin User',
        email: 'admin@gsap.com',
        password: 'admin123',
        role: 'admin',
        phone: '9876543210'
    },
    {
        name: 'Suresh Seller',
        email: 'seller@gsap.com',
        password: 'seller123',
        role: 'seller',
        phone: '9876543211'
    },
    {
        name: 'Rahul Customer',
        email: 'customer@gsap.com',
        password: 'customer123',
        role: 'customer',
        phone: '9876543212'
    }
];

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected...');

        // Clear existing data
        await User.deleteMany();
        await Product.deleteMany();

        console.log('Data Cleared...');

        // Create Users
        const createdUsers = await User.create(users);
        const seller = createdUsers[1];

        // Create Products (30 authentic local products)
        const products = [
            // BEAUTY
            { name: 'Faces Canada Strobe Cream', description: 'Instant illumination and glowy radiance.', mrp: 899, price: 719, category: 'Beauty', stock: 100, images: [{ public_id: 'b1', url: 'https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },
            { name: 'Organic Rose Water', description: 'Pure steam-distilled toner.', mrp: 499, price: 349, category: 'Beauty', stock: 80, images: [{ public_id: 'b2', url: 'https://images.unsplash.com/photo-1601049541289-9b1b7abcfe19?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },
            { name: 'Herbal Hair Oil', description: 'Nourishing bhringraj blend.', mrp: 699, price: 549, category: 'Beauty', stock: 50, images: [{ public_id: 'b3', url: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },
            { name: 'Charcoal Face Mask', description: 'Deep detoxifying clay mask.', mrp: 599, price: 399, category: 'Beauty', stock: 45, images: [{ public_id: 'b4', url: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },
            { name: 'Sandalwood Beauty Pack', description: 'Natural glowing face pack.', mrp: 599, price: 499, category: 'Beauty', stock: 40, images: [{ public_id: 'b5', url: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },

            // FASHION
            { name: 'Maroon Executive Shirt', description: 'Slim-fit formal shirt.', mrp: 1999, price: 999, category: 'Fashion', stock: 45, images: [{ public_id: 'f1', url: 'https://images.unsplash.com/photo-1621072156002-e2fcced0b170?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },
            { name: 'Military Olive Cargoes', description: 'Rugged multi-pocket pants.', mrp: 2499, price: 1499, category: 'Fashion', stock: 25, images: [{ public_id: 'f2', url: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },
            { name: 'Hand-Woven Silk Saree', description: 'Authentic Banarasi silk.', mrp: 8999, price: 5399, category: 'Fashion', stock: 10, images: [{ public_id: 'f3', url: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },
            { name: 'Block-Printed Kurti', description: 'Indigo block-printed summer wear.', mrp: 1899, price: 1045, category: 'Fashion', stock: 30, images: [{ public_id: 'f4', url: 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },
            { name: 'Custom Graphic Tee Bundle', description: 'Premium cotton t-shirts (Set of 3).', mrp: 1499, price: 1049, category: 'Fashion', stock: 30, images: [{ public_id: 'f5', url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },
            
            // ELECTRONICS
            { name: 'Bluetooth Wood Speaker', description: 'Real wood finish audio.', mrp: 2999, price: 1499, category: 'Electronics', stock: 15, images: [{ public_id: 'e1', url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },
            { name: 'Wireless Noise-Cancelling Buds', description: 'Active noise cancellation.', mrp: 4999, price: 1999, category: 'Electronics', stock: 50, images: [{ public_id: 'e2', url: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },
            { name: 'Minimalist Wooden Lamp', description: 'Adjustable brightness desk lamp.', mrp: 1999, price: 899, category: 'Electronics', stock: 20, images: [{ public_id: 'e3', url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },
            { name: 'Classic Smart Watch', description: 'Fitness tracking and notifications.', mrp: 5999, price: 2999, category: 'Electronics', stock: 35, images: [{ public_id: 'e4', url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },
            { name: 'Compact Power Bank', description: '10000mAh fast charging.', mrp: 1499, price: 799, category: 'Electronics', stock: 60, images: [{ public_id: 'e5', url: 'https://images.unsplash.com/photo-1609091839311-d536801027d3?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },

            // HOME DECOR
            { name: 'Terracotta Tea Set', description: 'Hand-molded 5-piece set.', mrp: 1299, price: 1039, category: 'Home Decor', stock: 12, images: [{ public_id: 'h1', url: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },
            { name: 'Bamboo Wall Clock', description: 'Eco-friendly sustainable clock.', mrp: 1199, price: 779, category: 'Home Decor', stock: 10, images: [{ public_id: 'h2', url: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },
            { name: 'Scented Soy Candles', description: 'Lavender and jasmine set.', mrp: 899, price: 449, category: 'Home Decor', stock: 40, images: [{ public_id: 'h3', url: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },
            { name: 'Abstract Canvas Art', description: 'Hand-painted local art.', mrp: 3499, price: 1999, category: 'Home Decor', stock: 5, images: [{ public_id: 'h4', url: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },
            { name: 'Hand-Woven Rug', description: 'Cotton multi-color rug.', mrp: 1999, price: 1299, category: 'Home Decor', stock: 15, images: [{ public_id: 'h5', url: 'https://images.unsplash.com/photo-1575414003591-ece8d0416c7a?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },

            // KITCHEN
            { name: 'Cold-Pressed Mustard Oil', description: 'Pure wood-pressed oil.', mrp: 399, price: 359, category: 'Kitchen', stock: 50, images: [{ public_id: 'k1', url: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },
            { name: 'Vintage Copper Jug', description: 'Health-beneficial copperware.', mrp: 2499, price: 1875, category: 'Kitchen', stock: 20, images: [{ public_id: 'k2', url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },
            { name: 'Cast Iron Skillet', description: 'Pre-seasoned heavy duty.', mrp: 1899, price: 1499, category: 'Kitchen', stock: 15, images: [{ public_id: 'k3', url: 'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },
            { name: 'Handmade Cotton Apron', description: 'Adjustable boutique apron.', mrp: 699, price: 499, category: 'Kitchen', stock: 30, images: [{ public_id: 'k4', url: 'https://images.unsplash.com/photo-1583953823971-a465fd9cfa79?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },
            { name: 'Wooden Spice Box', description: 'Artisanal sheesham wood.', mrp: 1499, price: 999, category: 'Kitchen', stock: 10, images: [{ public_id: 'k5', url: 'https://images.unsplash.com/photo-1591348119941-272648416c5e?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },

            // FOOTWEAR
            { name: 'Handcrafted Kolhapuri', description: 'Traditional leather chappals.', mrp: 1299, price: 899, category: 'Footwear', stock: 25, images: [{ public_id: 's1', url: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },
            { name: 'Artisan Tan Sneakers', description: 'Premium hand-stitched leather.', mrp: 3499, price: 1924, category: 'Footwear', stock: 15, images: [{ public_id: 's2', url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },
            { name: 'Black Formal Oxfords', description: 'Classic executive leather.', mrp: 4499, price: 3374, category: 'Footwear', stock: 10, images: [{ public_id: 's3', url: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },
            { name: 'Lavender Mesh Runners', description: 'Breathable sports mesh.', mrp: 2999, price: 1499, category: 'Footwear', stock: 40, images: [{ public_id: 's4', url: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800' }], seller: seller._id },
            { name: 'Ethnic Suede Mojari', description: 'Hand-embroidered festive wear.', mrp: 1899, price: 1299, category: 'Footwear', stock: 20, images: [{ public_id: 's5', url: 'https://images.unsplash.com/photo-1621235129654-754e0c42f067?auto=format&fit=crop&q=80&w=800' }], seller: seller._id }
        ];

        await Product.create(products);

        console.log('Products Created...');
        console.log('Database Seeded Successfully! 🌱');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

seedData();
