
const { DataTypes } =require("sequelize");
const sequelize=require("../config/db");
const Transaksi = sequelize.define("Transaksi", {
    idTransaksi: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4
    },

    noInvoice: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },

    chasierId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: "chaiser",
            key: "id_chasier"
        }
    },

    metodePembayaran: {
        type: DataTypes.ENUM("tunai", "transfer", "qris"),
        allowNull: false
    },
    paidCostumers:{
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false,
        defaultValue: 0
    },
    kembalian:{
                type: DataTypes.DECIMAL(12, 2),
        allowNull: false,
        defaultValue: 0
    },
    totalHarga: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false,
        defaultValue: 0
    }
}, {
  tableName: 'transaksi', // Nama tabel pasti 'Transaksi' (huruf kecil)
  underscored: true       // Menggunakan snake_case (created_at, updated_at)
});



module.exports=Transaksi;
