window.SENSASIPRO_DB = {
  namespace: 'db_sensasipro',
  brand: 'SENSASIPRO.COM',
  firebaseConfig: {
    apiKey: "AIzaSyD9j2SdhEomDEYADmRsUt0qPtFbOxiyOmc",
    authDomain: "sensasipro-db.firebaseapp.com",
    projectId: "sensasipro-db",
    storageBucket: "sensasipro-db.firebasestorage.app",
    messagingSenderId: "723567213590",
    appId: "1:723567213590:web:50004072471f7ca017c937",
    measurementId: "G-C98798Z1VY"
  },
  collections: {
    customers: 'customers_db',
    invoices: 'invoices_history',
    tracking: 'order_tracking',
    addresses: 'shipping_addresses',
    categories: 'customer_categories'
  },
  normInv(v) {
    return String(v || '').trim().toUpperCase();
  },
  invDocId(v) {
    return this.normInv(v).replace(/\//g, '_').replace(/[^A-Z0-9_-]/g, '_');
  },
  normPhone(v) {
    return String(v || '').replace(/\D/g, '');
  },
  customerKey(name, phone) {
    return `${this.normInv(name)}__${this.normPhone(phone)}`;
  }
};

/* ===== Akses data per akun: owner melihat semua, staff/marketing hanya miliknya ===== */
Object.assign(window.SENSASIPRO_DB, {
  ownerUid: 'hkWlglY8j3gC4F4uLfiv0tElGMo2',
  staffPrefix: 'INV/MK',
  uid() { try { return firebase.auth().currentUser?.uid || ''; } catch { return ''; } },
  isStaffOnly() { const u = this.uid(); return Boolean(u) && u !== this.ownerUid; },
  mine(ref, field, dir) {
    if (this.isStaffOnly()) return ref.where('ownerUid', '==', this.uid());
    return field ? ref.orderBy(field, dir) : ref;
  },
  stamp(data) { return this.isStaffOnly() ? { ...data, ownerUid: this.uid() } : data; },
  // Bersihkan salinan lokal saat berganti ke/dari akun marketing di perangkat yang sama
  guardCache(user) {
    if (!user) return false;
    const last = localStorage.getItem('sp_last_uid');
    if (last === user.uid) return false;
    localStorage.setItem('sp_last_uid', user.uid);
    if (user.uid === this.ownerUid && (!last || last === this.ownerUid)) return false;
    ['sensasi_crm_customers_v3', 'sensasi_invoice_state_v12', 'sensasi_invoice_history_v12',
     'sensasi_invoices_history_v1', 'invoices_history', 'sensasi_invoices_v1', 'sensasi_invoices_v2',
     'sensasi_label_batch_v2', 'sensasipro_recent_orders_v1', 'sensasi_loyalty_invoice_draft_v1',
     'sensasi_loyalty_claimed_v1'].forEach(k => localStorage.removeItem(k));
    return true;
  }
});
