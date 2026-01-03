const Database = require('better-sqlite3');
const path = require('path');

const merchantDbPath = path.join(__dirname, 'Merchantdb/merchant.db');
const db = new Database(merchantDbPath);

try {
    const merchants = db.prepare('SELECT id, name, industry, address, created_at FROM merchants ORDER BY id').all();
    
    if (merchants.length === 0) {
        console.log('❌ No merchants found.');
    } else {
        console.log('\n=============================================');
        console.log(`ALL MERCHANTS (${merchants.length})`);
        console.log('=============================================');
        console.table(merchants);
    }
    
    db.close();
} catch (err) {
    console.error('❌ Error listing merchants:', err);
    db.close();
    process.exit(1);
}