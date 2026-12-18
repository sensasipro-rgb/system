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