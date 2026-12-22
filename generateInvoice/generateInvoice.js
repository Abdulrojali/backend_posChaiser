
const generateInvoice = () => {
    const tanggal = new Date()
        .toISOString()
        .slice(0, 10)
        .replaceAll("-", "");

    const random = Math.floor(100000 + Math.random() * 900000);

    return `INV-${tanggal}-${random}`;
};

module.exports={generateInvoice}
