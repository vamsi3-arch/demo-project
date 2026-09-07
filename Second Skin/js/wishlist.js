window.SS = window.SS || {};

SS.wish = (() => {
    const db = () => SS.store.get();
    const bucket = () => db().session || 'guest';
    const ids = () => (db().wishlists[bucket()] ||= []);

    const has = id => ids().includes(id);
    const count = () => ids().length;

    const toggle = id => {
        const list = ids();
        const added = !list.includes(id);
        added ? list.push(id) : list.splice(list.indexOf(id), 1);
        SS.store.save();
        return added;
    };

    return {
        ids,
        has,
        count,
        toggle
    };
})();