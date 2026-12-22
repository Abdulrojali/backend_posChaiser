const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Product = sequelize.define("Product", {
      idProduk: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
    namaProduk: {
        type: DataTypes.STRING, // Diubah dari CHAR agar tidak menambah spasi kosong
        allowNull: false
    },
    harga: {
        type: DataTypes.STRING, // Di Sequelize gunakan STRING (otomatis VARCHAR(255)), bukan DataTypes.VARCHAR
        allowNull: false,
        
    },
    stock: {
        type: DataTypes.STRING, // Diubah dari CHAR menjadi VARCHAR(255) agar hash bcrypt aman
        allowNull: false
    }
}
, {
  tableName: 'product', // Nama tabel pasti 'transaksi' (huruf kecil)
  underscored: true       // Menggunakan snake_case (created_at, updated_at)
}
);

module.exports = Product;
