const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const detailTransaksi = sequelize.define("detailTransaksi",{
  idDetailTransaksi: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
    transaksiId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "transaksi",
        key: "id_transaksi",
      },
    },
    produkid: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "product",
        key: "id_produk",
      },
    },
    qty: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 1 },
    },
    hargaSatuan: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
    },
    subtotal: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
    },
  },
   {
  tableName: 'detailtransaksi', // Nama tabel pasti 'transaksi' (huruf kecil)
  underscored: true       // Menggunakan snake_case (created_at, updated_at)
}
);

module.exports = detailTransaksi;
