window.SS = window.SS || {};

(() => {
    const CATEGORIES = [{
            slug: 'tshirts',
            name: 'T-Shirts',
            emoji: '👕',
            price: [399, 1299],
            items: ['Crew Tee', 'V-Neck Tee', 'Pocket Tee', 'Striped Tee', 'Henley Tee', 'Boxy Tee']
        },
        {
            slug: 'shirts',
            name: 'Shirts',
            emoji: '👔',
            price: [799, 2499],
            items: ['Oxford Shirt', 'Linen Shirt', 'Flannel Shirt', 'Denim Shirt', 'Camp Shirt', 'Slim Shirt']
        },
        {
            slug: 'jeans',
            name: 'Jeans',
            emoji: '👖',
            price: [999, 2999],
            items: ['Slim Jeans', 'Straight Jeans', 'Bootcut Jeans', 'Mom Jeans', 'Cargo Jeans', 'Wide-Leg Jeans']
        },
        {
            slug: 'dresses',
            name: 'Dresses',
            emoji: '👗',
            price: [1299, 4999],
            items: ['Midi Dress', 'Wrap Dress', 'Slip Dress', 'Shirt Dress', 'A-Line Dress', 'Maxi Dress']
        },
        {
            slug: 'tops',
            name: 'Tops & Blouses',
            emoji: '👚',
            price: [599, 1999],
            items: ['Blouse', 'Crop Top', 'Peplum Top', 'Satin Cami', 'Puff Top', 'Knotted Top']
        },
        {
            slug: 'ethnic',
            name: 'Ethnic Wear',
            emoji: '🥻',
            price: [1499, 6999],
            items: ['Kurta Set', 'Anarkali', 'Chanderi Saree', 'Sharara Set', 'Kurti', 'Lehenga']
        },
        {
            slug: 'jackets',
            name: 'Jackets',
            emoji: '🥼',
            price: [2999, 9999],
            items: ['Bomber Jacket', 'Denim Jacket', 'Blazer', 'Trench Coat', 'Puffer Jacket', 'Utility Jacket']
        },
        {
            slug: 'knitwear',
            name: 'Knitwear',
            emoji: '🧶',
            price: [1499, 4999],
            items: ['Cable Sweater', 'Cardigan', 'Turtleneck', 'Pullover', 'Knit Vest', 'Ribbed Sweater']
        },
        {
            slug: 'shorts',
            name: 'Shorts',
            emoji: '🩳',
            price: [499, 1499],
            items: ['Chino Shorts', 'Denim Shorts', 'Linen Shorts', 'Track Shorts', 'Pleated Shorts', 'Cargo Shorts']
        },
        {
            slug: 'activewear',
            name: 'Activewear',
            emoji: '🏃',
            price: [799, 2999],
            items: ['Training Tee', 'Leggings', 'Sports Bra', 'Track Jacket', 'Joggers', 'Performance Shorts']
        },
        {
            slug: 'footwear',
            name: 'Footwear',
            emoji: '👟',
            price: [1499, 9999],
            items: ['Sneakers', 'Running Shoes', 'Loafers', 'Chelsea Boots', 'Sandals', 'Slip-Ons']
        },
        {
            slug: 'bags',
            name: 'Bags',
            emoji: '👜',
            price: [1299, 8999],
            items: ['Tote Bag', 'Crossbody Bag', 'Backpack', 'Sling Bag', 'Clutch', 'Weekender Duffel']
        },
        {
            slug: 'watches',
            name: 'Watches',
            emoji: '⌚',
            price: [2999, 29999],
            items: ['Automatic Watch', 'Chronograph', 'Minimal Dial', 'Leather Strap Watch', 'Diver Watch', 'Smartwatch']
        },
        {
            slug: 'accessories',
            name: 'Accessories',
            emoji: '🕶️',
            price: [499, 3999],
            items: ['Sunglasses', 'Leather Belt', 'Silk Scarf', 'Baseball Cap', 'Cardholder', 'Beaded Bracelet']
        },
        {
            slug: 'loungewear',
            name: 'Loungewear',
            emoji: '🧦',
            price: [699, 2499],
            items: ['Lounge Tee', 'Pyjama Set', 'Robe', 'Lounge Pants', 'Sleep Shirt', 'Loungewear Set']
        }
    ];

    const BRANDS = ['Aurel', 'Nordveil', 'Kestrel & Co', 'Monoform', 'Second Skin', 'Lumière', 'Kaya', 'Vertex', 'Atelier Nine', 'Fold'];
    const ADJ = ['Essential', 'Classic', 'Oversized', 'Signature', 'Vintage', 'Ribbed', 'Studio', 'Everyday', 'Heritage', 'Soft', 'Structured', 'Weekend', 'Coastal', 'Uptown', 'Nomad'];
    const COLORS = [{
            name: 'Ivory',
            hex: '#f2ede3'
        }, {
            name: 'Blush',
            hex: '#e8c1bb'
        },
        {
            name: 'Sage',
            hex: '#a8b79a'
        }, {
            name: 'Camel',
            hex: '#b78a5c'
        },
        {
            name: 'Terracotta',
            hex: '#c1633f'
        }, {
            name: 'Denim',
            hex: '#4a6a8a'
        },
        {
            name: 'Olive',
            hex: '#6b7a4f'
        }, {
            name: 'Navy',
            hex: '#22314e'
        },
        {
            name: 'Charcoal',
            hex: '#3a3a38'
        }, {
            name: 'Black',
            hex: '#181818'
        }
    ];
    const APPAREL = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
    const SHOES = ['6', '7', '8', '9', '10', '11'];
    const ONE_SIZE = new Set(['bags', 'watches', 'accessories']);
    const GRADIENTS = [
        ['#e8e2d6', '#cfc6b4'],
        ['#d8d3c8', '#a8a49a'],
        ['#cfd8d3', '#9db3a6'],
        ['#e3d5cc', '#c3a99a'],
        ['#d9d2e0', '#a89fb8'],
        ['#d6dde6', '#9fb2c8']
    ];

    function mulberry32(seed) {
        return () => {
            seed |= 0;
            seed = (seed + 0x6D2B79F5) | 0;
            let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
            t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }
    const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
    const pickN = (r, arr, n) => {
        const copy = [...arr],
            out = [];
        while (n-- && copy.length) out.push(copy.splice(Math.floor(r() * copy.length), 1)[0]);
        return out;
    };
    const round50 = n => Math.round(n / 50) * 50;
    const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
    const hashStr = s => {
        let h = 9;
        for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 387420489);
        return h;
    };

    const products = [];
    const byId = {};
    const counts = {};

    CATEGORIES.forEach((cat, ci) => {
        counts[cat.slug] = 32;
        const r = mulberry32((ci + 1) * 7919);
        for (let i = 0; i < 32; i++) {
            const price = round50(cat.price[0] + r() * (cat.price[1] - cat.price[0]));
            const onSale = r() < 0.35;
            const p = {
                id: `${cat.slug}-${i + 1}`,
                name: `${pick(r, BRANDS)} ${pick(r, ADJ)} ${pick(r, cat.items)}`,
                category: cat.slug,
                categoryName: cat.name,
                emoji: cat.emoji,
                price,
                oldPrice: onSale ? round50(price * (1.15 + r() * 0.45)) : null,
                rating: clamp(+(3.4 + r() * 1.5).toFixed(1), 3.4, 4.9),
                reviews: 5 + Math.floor(r() * 880),
                colors: pickN(r, COLORS, 2 + Math.floor(r() * 3)),
                sizes: cat.slug === 'footwear' ? SHOES : (ONE_SIZE.has(cat.slug) ? ['One Size'] : APPAREL),
                gradient: GRADIENTS[(ci * 3 + i) % GRADIENTS.length],
                badge: onSale ? 'sale' : (r() < 0.15 ? 'new' : null),
                stock: 4 + Math.floor(r() * 40)
            };
            p.description = `${p.name} — cut from premium, breathable fabric with a focus on fit, feel and durability. A ${cat.name.toLowerCase()} staple designed in-house, easy to care for and finished with thoughtful details. Made to be lived in, season after season.`;
            products.push(p);
            byId[p.id] = p;
        }
    });

    const REVIEWERS = ['Aarav M.', 'Priya S.', 'Rohit K.', 'Ananya R.', 'Vikram T.', 'Meera J.', 'Kabir N.', 'Sneha D.', 'Ishaan P.', 'Diya V.'];
    const REVIEW_TEXTS = [
        'Exactly as pictured. The fit is spot on and the fabric feels premium.',
        'Ordered my usual size and it fits perfectly. Would definitely buy again.',
        'Great quality for the price. Shipping was quick too.',
        'The colour is slightly different in person but still lovely.',
        'Comfortable and well stitched. Second Skin never disappoints.',
        'Been wearing it weekly for months and it still looks new.',
        'Sized up for a relaxed fit — very happy with it.',
        'The finishing details are what sold me. Fully recommended.',
        'Good, but I wish it came in more colours.',
        'My new favourite. Already ordered a second one.'
    ];

    const productReviews = p => {
        const r = mulberry32(hashStr(p.id));
        const n = 3 + Math.floor(r() * 4);
        return Array.from({
            length: n
        }, () => ({
            name: pick(r, REVIEWERS),
            rating: clamp(Math.round(p.rating + (r() * 1.6 - 0.8)), 1, 5),
            text: pick(r, REVIEW_TEXTS),
            date: Date.now() - Math.floor(r() * 90) * 86400000,
            verified: r() < 0.7
        })).sort((a, b) => b.date - a.date);
    };

    SS.data = {
        categories: CATEGORIES,
        products,
        byId,
        counts,
        productReviews
    };
})();