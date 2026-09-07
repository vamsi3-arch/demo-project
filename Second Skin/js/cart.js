window.SS = window.SS || {};

SS.cart = (() => {
    const FREE_SHIP_OVER = 1999;
    const SHIP_FEE = 99;

    const db = () => SS.store.get();
    const bucket = () => db().session || 'guest';
    const lines = () => (db().carts[bucket()] ||= []);

    const add = (productId, {
        qty = 1,
        size,
        color
    } = {}) => {
        const p = SS.data.byId[productId];
        if (!p) throw new Error('Product not found.');
        if (p.sizes.length > 1 && !size) throw new Error('Please choose a size.');
        size = size || p.sizes[0];
        color = color || p.colors[0].name;
        qty = Math.max(1, Math.min(qty, p.stock));

        const key = `${productId}|${size}|${color}`;
        const line = lines().find(l => l.key === key);
        if (line) line.qty = Math.min(line.qty + qty, p.stock);
        else lines().push({
            key,
            id: productId,
            size,
            color,
            qty
        });
        SS.store.save();
    };

    const qty = key => lines().find(l => l.key === key)?.qty || 0;

    const setQty = (key, q) => {
        const line = lines().find(l => l.key === key);
        if (!line) return;
        line.qty = q;
        if (line.qty <= 0) remove(key);
        else SS.store.save();
    };

    const remove = key => {
        const d = db();
        d.carts[bucket()] = lines().filter(l => l.key !== key);
        SS.store.save();
    };

    const clear = () => {
        db().carts[bucket()] = [];
        SS.store.save();
    };

    /* Product data joined with cart lines */
    const detailed = () => lines().map(l => {
        const p = SS.data.byId[l.id];
        return {
            ...p,
            ...l,
            lineTotal: p.price * l.qty
        };
    });

    const count = () => lines().reduce((n, l) => n + l.qty, 0);
    const subtotal = () => lines().reduce((n, l) => n + SS.data.byId[l.id].price * l.qty, 0);

    const totals = () => {
        const sub = subtotal();
        const shipping = sub === 0 || sub >= FREE_SHIP_OVER ? 0 : SHIP_FEE;
        return {
            sub,
            shipping,
            total: sub + shipping,
            freeShipOver: FREE_SHIP_OVER
        };
    };

    return {
        add,
        qty,
        setQty,
        remove,
        clear,
        detailed,
        count,
        subtotal,
        totals,
        FREE_SHIP_OVER
    };
})();