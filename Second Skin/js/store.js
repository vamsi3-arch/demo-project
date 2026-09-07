window.SS = window.SS || {};

SS.store = (() => {
  const KEY = 'ss-store-v1';
  const blank = () => ({ users: [], session: null, carts: { guest: [] }, wishlists: { guest: [] }, orders: [], reviews: {} });

  let db;
  try { db = JSON.parse(localStorage.getItem(KEY)) || blank(); }
  catch { db = blank(); }
  db = Object.assign(blank(), db); // heal any missing keys after schema changes

  const save = () => localStorage.setItem(KEY, JSON.stringify(db));

  /* Seed a demo account on first visit: demo@secondskin.test / demo1234 */
  if (!db.users.some(u => u.email === 'demo@secondskin.test')) {
    db.users.push({
      id: 'u-demo',
      name: 'Demo Customer',
      email: 'demo@secondskin.test',
      pass: SS.utils.hash('demo1234'),
      phone: '9876543210',
      role: 'buyer',
      wallet: 10000,
      addresses: [{
        id: 'a-demo', name: 'Demo Customer', phone: '9876543210',
        line1: '221B Lotus Residency, MG Road', city: 'Bengaluru',
        state: 'Karnataka', pincode: '560001', default: true
      }],
      createdAt: Date.now()
    });
    save();
  }

  return { get: () => db, save };
})();window.SS = window.SS || {};

SS.store = (() => {
    const KEY = 'ss-store-v1';
    const blank = () => ({
        users: [],
        session: null,
        carts: {
            guest: []
        },
        wishlists: {
            guest: []
        },
        orders: [],
        reviews: {}
    });

    let db;
    try {
        db = JSON.parse(localStorage.getItem(KEY)) || blank();
    } catch {
        db = blank();
    }
    db = Object.assign(blank(), db); // heal any missing keys after schema changes

    const save = () => localStorage.setItem(KEY, JSON.stringify(db));

    /* Seed a demo account on first visit: demo@secondskin.test / demo1234 */
    if (!db.users.some(u => u.email === 'demo@secondskin.test')) {
        db.users.push({
            id: 'u-demo',
            name: 'Demo Customer',
            email: 'demo@secondskin.test',
            pass: SS.utils.hash('demo1234'),
            phone: '9876543210',
            role: 'buyer',
            wallet: 10000,
            addresses: [{
                id: 'a-demo',
                name: 'Demo Customer',
                phone: '9876543210',
                line1: '221B Lotus Residency, MG Road',
                city: 'Bengaluru',
                state: 'Karnataka',
                pincode: '560001',
                default: true
            }],
            createdAt: Date.now()
        });
        save();
    }

    return {
        get: () => db,
        save
    };
})();