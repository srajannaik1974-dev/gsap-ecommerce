require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const seedProducts = [
    { name: 'Faces Canada Strobe Cream', public_id: 'b1', url: 'https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?auto=format&fit=crop&q=80&w=800' },
    { name: 'Organic Rose Water', public_id: 'b2', url: 'https://images.unsplash.com/photo-1601049541289-9b1b7abcfe19?auto=format&fit=crop&q=80&w=800' },
    { name: 'Herbal Hair Oil', public_id: 'b3', url: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800' },
    { name: 'Charcoal Face Mask', public_id: 'b4', url: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800' },
    { name: 'Sandalwood Beauty Pack', public_id: 'b5', url: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&q=80&w=800' },
    { name: 'Maroon Executive Shirt', public_id: 'f1', url: 'https://images.unsplash.com/photo-1621072156002-e2fcced0b170?auto=format&fit=crop&q=80&w=800' },
    { name: 'Military Olive Cargoes', public_id: 'f2', url: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800' },
    { name: 'Hand-Woven Silk Saree', public_id: 'f3', url: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=800' },
    { name: 'Block-Printed Kurti', public_id: 'f4', url: 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&q=80&w=800' },
    { name: 'Custom Graphic Tee Bundle', public_id: 'f5', url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800' },
    { name: 'Bluetooth Wood Speaker', public_id: 'e1', url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800' },
    { name: 'Wireless Noise-Cancelling Buds', public_id: 'e2', url: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=800' },
    { name: 'Minimalist Wooden Lamp', public_id: 'e3', url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=800' },
    { name: 'Classic Smart Watch', public_id: 'e4', url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800' },
    { name: 'Compact Power Bank', public_id: 'e5', url: 'https://images.unsplash.com/photo-1609091839311-d536801027d3?auto=format&fit=crop&q=80&w=800' },
    { name: 'Terracotta Tea Set', public_id: 'h1', url: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&q=80&w=800' },
    { name: 'Bamboo Wall Clock', public_id: 'h2', url: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&q=80&w=800' },
    { name: 'Scented Soy Candles', public_id: 'h3', url: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=800' },
    { name: 'Abstract Canvas Art', public_id: 'h4', url: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=800' },
    { name: 'Hand-Woven Rug', public_id: 'h5', url: 'https://images.unsplash.com/photo-1575414003591-ece8d0416c7a?auto=format&fit=crop&q=80&w=800' },
    { name: 'Cold-Pressed Mustard Oil', public_id: 'k1', url: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=800' },
    { name: 'Vintage Copper Jug', public_id: 'k2', url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800' },
    { name: 'Cast Iron Skillet', public_id: 'k3', url: 'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&q=80&w=800' },
    { name: 'Handmade Cotton Apron', public_id: 'k4', url: 'https://images.unsplash.com/photo-1583953823971-a465fd9cfa79?auto=format&fit=crop&q=80&w=800' },
    { name: 'Wooden Spice Box', public_id: 'k5', url: 'https://images.unsplash.com/photo-1591348119941-272648416c5e?auto=format&fit=crop&q=80&w=800' },
    { name: 'Handcrafted Kolhapuri', public_id: 's1', url: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&q=80&w=800' },
    { name: 'Artisan Tan Sneakers', public_id: 's2', url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800' },
    { name: 'Black Formal Oxfords', public_id: 's3', url: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&q=80&w=800' },
    { name: 'Lavender Mesh Runners', public_id: 's4', url: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800' },
    { name: 'Ethnic Suede Mojari', public_id: 's5', url: 'https://images.unsplash.com/photo-1621235129654-754e0c42f067?auto=format&fit=crop&q=80&w=800' }
];

mongoose.connect(process.env.MONGO_URI).then(async () => {
    try {
        const products = await Product.find({});
        for (let p of products) {
            const originalData = seedProducts.find(s => s.name === p.name);
            if (originalData) {
                p.images = [{ public_id: originalData.public_id, url: originalData.url }];
                await p.save();
            }
        }
        console.log("SUCCESS! DB reverted to original Unsplash images.");
        process.exit(0);
    } catch (err) {
        console.error("Error:", err);
        process.exit(1);
    }
});
