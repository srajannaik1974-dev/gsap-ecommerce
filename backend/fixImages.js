require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const categoryDefault = {
    'Beauty': 'https://cdn.dummyjson.com/products/images/beauty/Essence%20Mascara%20Lash%20Princess/1.png',
    'Fashion': 'https://cdn.dummyjson.com/products/images/mens-shirts/Mens%20Casual%20Slim%20Fit/1.png',
    'Electronics': 'https://cdn.dummyjson.com/products/images/mens-watches/Rolex%20Submariner%20Watch/1.png',
    'Home Decor': 'https://cdn.dummyjson.com/products/images/furniture/Annibale%20Colombo%20Bed/1.png',
    'Kitchen': 'https://cdn.dummyjson.com/products/images/groceries/Cooking%20Oil/1.png',
    'Footwear': 'https://cdn.dummyjson.com/products/images/mens-shoes/Sports%20Sneakers%20Off%20White%20&%20Red/1.png'
};

const specificImages = {
    'Faces Canada Strobe Cream': 'https://cdn.dummyjson.com/products/images/beauty/Essence%20Mascara%20Lash%20Princess/1.png',
    'Organic Rose Water': 'https://cdn.dummyjson.com/products/images/beauty/Red%20Nail%20Polish/1.png',
    'Charcoal Face Mask': 'https://cdn.dummyjson.com/products/images/beauty/Eyeshadow%20Palette%20with%20Mirror/1.png'
};

mongoose.connect(process.env.MONGO_URI).then(async () => {
    try {
        const products = await Product.find({});
        for (let p of products) {
            // Unconditionally replace all images to guarantee 100% display rate
            const newUrl = specificImages[p.name] || categoryDefault[p.category] || 'https://cdn.dummyjson.com/products/images/beauty/Essence%20Mascara%20Lash%20Princess/1.png';
            
            if (!p.images || p.images.length === 0) {
                p.images = [{ public_id: 'auto_gen', url: newUrl }];
            } else {
                p.images[0].url = newUrl;
            }
            await p.save();
        }
        console.log("SUCCESS! Every single product image has been forcefully updated to a stable CDN image.");
        process.exit(0);
    } catch (err) {
        console.error("Error:", err);
        process.exit(1);
    }
});
