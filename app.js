const express = require("express")
const cors = require('cors');
require("dotenv").config()

const app = express()
app.use(express.json())
app.use(cors({
  origin: 'http://localhost:5173', // URL frontend Vite (tidak boleh '*')
  credentials: true,               // Wajib true karena Axios pakai withCredentials: true
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

const routerChaiser = require("./router/chaiser")
const routerProduk = require("./router/produk")
const routerTransaksi = require("./router/transaksi")
app.get('/', (req, res) => {
  res.json({ status: 'OK', message: 'Backend POS berjalan di Vercel!' });
});
app.use("/chasier",routerChaiser)
app.use("/product",routerProduk)
app.use("/transaksi",routerTransaksi)

if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server lokal berjalan di port ${PORT}`);
  });
}
