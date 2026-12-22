const Transaksi = require("../models/transaksi")
const {generateInvoice} = require("../generateInvoice/generateInvoice.js")
const detailTransaksi = require("../models/detailtransaksi.js")
const sequelize = require("../config/db.js")
const {QueryTypes}=require("sequelize")
const product = require("../models/produk.js")
const getTransaksi = async(req,res)=>{
    try{
const data = await sequelize.query(
  `
  SELECT 
    t.id_transaksi AS "idTransaksi",
    t.no_invoice AS "noInvoice",
    t.chasier_id AS "chasierId",
    u.name AS "namaChasier",
    t.metode_pembayaran AS "metodePembayaran",
    t.total_harga AS "totalHarga",
    t.created_at AS "createdAt",
    t.updated_at AS "updatedAt",
    COALESCE(
      json_agg(
        json_build_object(
          'idProduk', dt.produkid,
          'namaProduk', p.nama_produk,
          'qty', dt.qty,
          'hargaSatuan', dt.harga_satuan,
          'subtotal', dt.subtotal
        )
      ) FILTER (WHERE dt.transaksi_id IS NOT NULL),
      '[]'
    ) AS "detail"
  FROM transaksi t
  LEFT JOIN chaiser u ON t.chasier_id = u.id_chasier
  LEFT JOIN detailtransaksi dt ON t.id_transaksi = dt.transaksi_id
  LEFT JOIN product p ON dt.produkid = p.id_produk
  GROUP BY t.id_transaksi, u.name
  ORDER BY t.created_at DESC
  `,
  {
    type: QueryTypes.SELECT,
  }
);


        if(!data){
            res.status(400).json({
                massage:"not found data Transaksi"
            })
        }
        else{
            res.status(200).json({
                massage:"sukses ambil data Transaksi",
               data:data
            })
        }
    }
    catch(err){
        console.log(err)
        res.status(404).json({
            massage:err,
            status:404
        })
    }
}

const newTransaksi = async (req, res) => {
  // 1. Mulai database transaction
  const t = await sequelize.transaction();

  try {
    const generateInvoiceTransaksi = generateInvoice();
    const { metodePembayaran, detail,paid } = req.body;

    if (!detail || detail.length === 0) {
      await t.rollback();
      return res.status(400).json({ message: "Detail transaksi tidak boleh kosong" });
    }

    let totalHarga = 0;
    const dataDetailSiapSimpan = [];

    // 2. Cek stok setiap produk & potong stoknya
    for (const item of detail) {
      // Ambil data produk dari database (lock baris agar aman jika ada 2 kasir bersamaan)
      const produk = await product.findByPk(item.idProduk, { transaction: t });

      if (!produk) {
        throw new Error(`Produk dengan ID ${item.idProduk} tidak ditemukan`);
      }

      // Cek apakah stok mencukupi (sesuaikan 'stok' dengan nama kolom stok di model Product-mu)
      if (produk.stock < item.qty) {
        throw new Error(`Stok ${produk.nama_produk} tidak mencukupi (Sisa: ${produk.stok})`);
      }

      // Hitung subtotal (lebih aman memakai harga dari DB: produk.harga, atau item.satuan jika harga dinamis)
      const hargaSatuan = Number(produk.harga); // atau item.satuan
      const subtotal = hargaSatuan * item.qty;
      totalHarga += subtotal;

      // Kurangi stok produk
      await produk.update(
        { stock: produk.stock - item.qty },
        { transaction: t }
      );

      dataDetailSiapSimpan.push({
        produkid: item.idProduk,
        qty: item.qty,
        hargaSatuan: hargaSatuan,
        subtotal: subtotal,
      });
    }

    // 3. Simpan header Transaksi
    const newTransaksiProduct = await Transaksi.create(
      {
        noInvoice: generateInvoiceTransaksi,
        chasierId: req.params.id,
        metodePembayaran,
        paidCostumers:paid,
        kembalian:paid-totalHarga,
        totalHarga,
      },
      { transaction: t }
    );

    // 4. Masukkan transaksiId ke setiap item detail lalu bulkCreate
    const detailDenganId = dataDetailSiapSimpan.map((d) => ({
      ...d,
      transaksiId: newTransaksiProduct.idTransaksi,
    }));

    await detailTransaksi.bulkCreate(detailDenganId, { transaction: t });

      // 5. Commit semua perubahan ke database (permanen)
    await t.commit();

    // 6. Ambil data lengkap transaksi untuk struk (di luar database transaction)
    const [strukData] = await sequelize.query(
      `
      SELECT 
        t.id_transaksi AS "idTransaksi",
        t.no_invoice AS "noInvoice",
        t.chasier_id AS "chasierId",
        u.name AS "namaChasier",
        t.metode_pembayaran AS "metodePembayaran",
        t.total_harga AS "totalHarga",
        t.created_at AS "createdAt",
        COALESCE(
          json_agg(
            json_build_object(
              'idProduk', dt.produkid,
              'namaProduk', p.nama_produk,
              'qty', dt.qty,
              'hargaSatuan', dt.harga_satuan,
              'subtotal', dt.subtotal
            )
          ) FILTER (WHERE dt.transaksi_id IS NOT NULL),
          '[]'
        ) AS "detail"
      FROM transaksi t
      LEFT JOIN chaiser u ON t.chasier_id = u.id_chasier
      LEFT JOIN detailtransaksi dt ON t.id_transaksi = dt.transaksi_id
      LEFT JOIN product p ON dt.produkid = p.id_produk
      WHERE t.id_transaksi = :idTransaksi
      GROUP BY t.id_transaksi, u.name
      `,
      {
        replacements: { idTransaksi: newTransaksiProduct.idTransaksi },
        type: QueryTypes.SELECT,
      }
    );

    return res.status(201).json({
      invoice: generateInvoiceTransaksi,
      data: strukData,
      message: "Transaksi berhasil disimpan",
      status: 201,
    });
  } catch (err) {
    if (!t.finished) {
      await t.rollback();
    }
    console.error("Detail Error Asli:", err);
    return res.status(400).json({
      message: err.message || "Gagal memproses transaksi",
    })
}
}

const getTransaksiByDateNow =async(req,res)=>{
  const dateNow= new Date()
  try{
    const selectDataTransaksiByDateNow = Transaksi.findAll({cratedAt:dateNow})
    if(selectDataTransaksiByDateNow){
      res.status(200).json({
        massage:"sukses get data transaksi by date now",
        data:selectDataTransaksiByDateNow
      })
    }
    else{
      res.status(301).json({
        massage:"invalid get transaksi by date",
        status:301
      })
    }
  }
catch (err) {
    console.error("Detail Error Asli:", err);
    return res.status(400).json({
      message: err.message || "Gagal memuat transaksi",
    })
  }
}


module.exports = {newTransaksi,getTransaksi,getTransaksiByDateNow}