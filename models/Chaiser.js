const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Chasier = sequelize.define("Chasier", {
      idChasier: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
    name: {
        type: DataTypes.STRING, // Diubah dari CHAR agar tidak menambah spasi kosong
        allowNull: false
    },
    username: {
        type: DataTypes.STRING, // Di Sequelize gunakan STRING (otomatis VARCHAR(255)), bukan DataTypes.VARCHAR
        allowNull: false,
        unique: true // Disarankan agar tidak ada username ganda
    },
    password: {
        type: DataTypes.STRING, // Diubah dari CHAR menjadi VARCHAR(255) agar hash bcrypt aman
        allowNull: false
    },
    
}
, {
  tableName: 'chaiser', // Nama tabel pasti 'transaksi' (huruf kecil)
  underscored: true       // Menggunakan snake_case (created_at, updated_at)
}
);

module.exports = Chasier;
