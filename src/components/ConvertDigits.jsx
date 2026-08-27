export const english2persian = (s) => {
    const e2p = s.replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d])
    return e2p;
};

export const persian2english = (s) => {
    const p2e = s.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
    return p2e;
};