const sequelize = require("../config/db");
const Transaksi = require("./Transaksi");
const detailTransaksi = require("./detailTransaksi");
const Chasier = require("./Chasier"); // sesuaikan nama file model kasir
const Product = require("./Product"); // sesuaikan nama file model produk

// 1. Relasi Transaksi <-> Chasier
Chasier.hasMany(Transaksi, {
  foreignKey: "chasierId", // nama atribut di model Transaksi
  sourceKey: "idChasier",  // sesuaikan dengan nama atribut PK di model Chasier (misal: idChasier atau id)
  as: "transaksi",
});
Transaksi.belongsTo(Chasier, {
  foreignKey: "chasierId",
  targetKey: "idChasier",  // sesuaikan dengan PK di model Chasier
  as: "chasier",
});

// 2. Relasi Transaksi <-> detailTransaksi
Transaksi.hasMany(detailTransaksi, {
  foreignKey: "transaksiId", // sama persis dengan atribut di detailTransaksi
  sourceKey: "idTransaksi",
  as: "detail",
});
detailTransaksi.belongsTo(Transaksi, {
  foreignKey: "transaksiId",
  targetKey: "idTransaksi",
  as: "transaksi",
});

// 3. Relasi Product <-> detailTransaksi
Product.hasMany(detailTransaksi, {
  foreignKey: "produkid",    // perhatikan 'i' kecil sesuai modelmu
  sourceKey: "idProduk",     // sesuaikan dengan nama atribut PK di model Product
  as: "detailTransaksi",
});
detailTransaksi.belongsTo(Product, {
  foreignKey: "produkid",
  targetKey: "idProduk",
  as: "produk",
});

module.exports = {
  sequelize,
  Transaksi,
  detailTransaksi,
  Chasier,
  Product,
};
