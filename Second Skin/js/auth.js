window.SS = window.SS || {};

SS.auth = (() => {
    const U = SS.utils;
    const db = () => SS.store.get();
    const save = () => SS.store.save();

    const current = () => db().users.find(u => u.id === db().session) || null;

    const register = ({
        name,
        email,
        password,
        phone = '',
        role = 'buyer'
    }) => {
        name = String(name || '').trim();
        email = String(email || '').trim().toLowerCase();
        if (name.length < 2) throw new Error('Please enter your full name.');
        if (!U.isEmail(email)) throw new Error("That email address doesn't look right.");
        if (String(password).length < 6) throw new Error('Password must be at least 6 characters.');
        if (phone && !U.isPhone(phone)) throw new Error('Enter a valid 10-digit mobile number.');
        if (db().users.some(u => u.email === email)) throw new Error('An account with this email already exists.');

        const user = {
            id: U.uid('u'),
            name,
            email,
            pass: U.hash(password),
            phone: String(phone).replace(/\D/g, ''),
            role,
            wallet: 10000,
            addresses: [],
            createdAt: Date.now()
        };
        db().users.push(user);
        mergeGuest(user.id);
        db().session = user.id;
        save();
        return user;
    };

    const login = (email, password) => {
        const user = db().users.find(u => u.email === String(email).trim().toLowerCase());
        if (!user || user.pass !== U.hash(password)) throw new Error('Invalid email or password.');
        mergeGuest(user.id);
        db().session = user.id;
        save();
        return user;
    };

    const logout = () => {
        db().session = null;
        save();
        location.href = 'index.html';
    };

    /* Carry the guest cart & wishlist into the account on sign-in. */
    const mergeGuest = userId => {
        const d = db();

        const guestCart = d.carts.guest || [];
        const userCart = d.carts[userId] || (d.carts[userId] = []);
        guestCart.forEach(g => {
            const same = userCart.find(l => l.key === g.key);
            if (same) same.qty = Math.max(same.qty, g.qty);
            else userCart.push(g);
        });
        d.carts.guest = [];

        const guestWish = d.wishlists.guest || [];
        const userWish = d.wishlists[userId] || (d.wishlists[userId] = []);
        guestWish.forEach(id => {
            if (!userWish.includes(id)) userWish.push(id);
        });
        d.wishlists.guest = [];
    };

    const update = patch => {
        Object.assign(current(), patch);
        save();
    };

    /* ---- Addresses ---- */
    const addAddress = data => {
        const u = current();
        const addr = {
            ...data,
            id: U.uid('a')
        };
        u.addresses.push(addr);
        if (u.addresses.length === 1) addr.default = true;
        save();
        return addr;
    };
    const setDefault = id => {
        current().addresses.forEach(a => (a.default = a.id === id));
        save();
    };
    const removeAddress = id => {
        const u = current();
        u.addresses = u.addresses.filter(a => a.id !== id);
        if (u.addresses.length && !u.addresses.some(a => a.default)) setDefault(u.addresses[0].id);
        save();
    };

    return {
        current,
        register,
        login,
        logout,
        update,
        addAddress,
        setDefault,
        removeAddress
    };
})();