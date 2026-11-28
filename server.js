const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Konfigurasi Nexa API tertanam langsung (siap jalan tanpa setting ulang)
const NEXA_BASE_URL = 'https://api.nexadev.my.id';
const NEXA_API_KEY = process.env.NEXA_API_KEY || 'jagoan123';

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let activeUsers = 1428;

// Endpoint statistik & status API
app.get('/api/stats', (req, res) => {
    activeUsers += Math.floor(Math.random() * 2);
    res.json({
        status: 'online',
        apiConnected: true,
        provider: 'Nexa API',
        brand: 'ALIGHT MOTION PREMIUM by xchilmii importantes',
        users: activeUsers
    });
});

// Endpoint Langkah 1: Kirim Magic Link via Nexa API (/am/send/)
app.post('/api/send-link', async (req, res) => {
    const { email } = req.body;
    if (!email || !email.includes('@')) {
        return res.status(400).json({ success: false, message: 'Format email tidak valid!' });
    }

    try {
        const targetUrl = `${NEXA_BASE_URL}/am/send/?key=${encodeURIComponent(NEXA_API_KEY)}&email=${encodeURIComponent(email)}`;
        const apiRes = await fetch(targetUrl);
        const data = await apiRes.json().catch(() => ({}));

        const isSuccess = apiRes.ok && (data.status === true || data.status === 'success' || data.success === true || !data.error);

        if (isSuccess) {
            return res.json({
                success: true,
                message: data.message || `Magic Link berhasil dikirim ke ${email}!`,
                raw: data
            });
        } else {
            return res.status(400).json({
                success: false,
                message: data.message || data.error || 'Gagal mengirim Magic Link dari API.',
                raw: data
            });
        }
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: `Koneksi ke Nexa API gagal: ${err.message}`
        });
    }
});

// Endpoint Langkah 2: Verifikasi Link & Aktivasi VIP via Nexa API (/am/verif/)
app.post('/api/verify-vip', async (req, res) => {
    const { email, link } = req.body;
    if (!email || !email.includes('@')) {
        return res.status(400).json({ success: false, message: 'Email akun wajib diisi!' });
    }
    if (!link || !link.includes('http')) {
        return res.status(400).json({ success: false, message: 'URL Magic Link dari email tidak valid!' });
    }

    try {
        const targetUrl = `${NEXA_BASE_URL}/am/verif/?key=${encodeURIComponent(NEXA_API_KEY)}&email=${encodeURIComponent(email)}&link=${encodeURIComponent(link)}`;
        const apiRes = await fetch(targetUrl);
        const data = await apiRes.json().catch(() => ({}));

        const isSuccess = apiRes.ok && (data.status === true || data.status === 'success' || data.success === true || !data.error);

        if (isSuccess) {
            return res.json({
                success: true,
                email,
                license: 'VIP PRO 1 TAHUN',
                message: data.message || `Verifikasi sukses! VIP Pro aktif untuk ${email}`,
                raw: data
            });
        } else {
            return res.status(400).json({
                success: false,
                message: data.message || data.error || 'Verifikasi link gagal atau link kadaluarsa.',
                raw: data
            });
        }
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: `Koneksi verifikasi Nexa API gagal: ${err.message}`
        });
    }
});

app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

if (require.main === module) {
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`==================================================`);
        console.log(`⚡ ALIGHT MOTION PREMIUM by xchilmii importantes v3.0`);
        console.log(`🔗 Nexa API Connected (Key: ${NEXA_API_KEY})`);
        console.log(`🚀 Server berjalan 24 Jam di: http://localhost:${PORT}`);
        console.log(`==================================================`);
    });
}

module.exports = app;
