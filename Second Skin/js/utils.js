window.SS = window.SS || {};

SS.utils = (() => {
    const money = n => '₹' + Math.round(n).toLocaleString('en-IN');
    const esc = s => String(s).replace(/[&<>"']/g, c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    } [c]));
    const uid = p => `${p}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
    const debounce = (fn, ms = 250) => {
        let t;
        return (...a) => {
            clearTimeout(t);
            t = setTimeout(() => fn(...a), ms);
        };
    };
    const dateFmt = ts => new Date(ts).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    });
    const timeFmt = ts => new Date(ts).toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit'
    });
    const qs = name => new URLSearchParams(location.search).get(name);
    const digits = v => String(v).replace(/\D/g, '');

    /* Demo-grade password hash — NOT for real production use. */
    const hash = s => {
        let h = 5381;
        for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
        return h.toString(36);
    };

    /* ---- Validation ---- */
    const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v).trim());
    const isPhone = v => /^[6-9]\d{9}$/.test(String(v).replace(/[\s-]/g, ''));
    const isPincode = v => /^\d{6}$/.test(String(v).trim());
    const isUPI = v => /^[\w.-]{2,}@[a-zA-Z]{2,}$/.test(String(v).trim());
    const isCVV = v => /^\d{3,4}$/.test(String(v).trim());

    /* Luhn checksum — real card validation, as banks use */
    const luhn = raw => {
        const num = digits(raw);
        if (num.length < 13 || num.length > 19) return false;
        let sum = 0,
            dbl = false;
        for (let i = num.length - 1; i >= 0; i--) {
            let d = +num[i];
            if (dbl) {
                d *= 2;
                if (d > 9) d -= 9;
            }
            sum += d;
            dbl = !dbl;
        }
        return sum % 10 === 0;
    };

    const isExpiry = v => {
        const m = String(v).trim().match(/^(\d{2})\s*\/?\s*(\d{2})$/);
        if (!m) return false;
        const mm = +m[1],
            yy = +m[2];
        if (mm < 1 || mm > 12) return false;
        const now = new Date();
        return yy > now.getFullYear() % 100 || (yy === now.getFullYear() % 100 && mm >= now.getMonth() + 1);
    };

    /* Masking for stored payment details */
    const maskCard = num => `•••• ${digits(num).slice(-4)}`;
    const maskUPI = v => {
        const [user, bank] = v.split('@');
        return `${user.slice(0, 2)}•••@${bank}`;
    };

    return {
        money,
        esc,
        uid,
        debounce,
        dateFmt,
        timeFmt,
        qs,
        digits,
        hash,
        isEmail,
        isPhone,
        isPincode,
        isUPI,
        isCVV,
        luhn,
        isExpiry,
        maskCard,
        maskUPI
    };
})();