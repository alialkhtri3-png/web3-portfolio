import express from "express";
import cors from "cors";
import { ethers } from "ethers";

const app = express();

// السماح لصفحة الويب بقراءة البيانات
app.use(cors()); 

// إنشاء مسار (رابط) يجلب الرصيد
app.get("/api/balance", async (req, res) => {
    try {
        const etherscanApiKey = "RTGGMWV35BJY3291H2UIK5DWMGE3NZ74BB"; // ضع مفتاحك الحقيقي هنا
        const provider = new ethers.EtherscanProvider("mainnet", etherscanApiKey);
        const address = "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045";
        
        const balance = await provider.getBalance(address);
        const formattedBalance = ethers.formatEther(balance);
        
        // إرسال الرصيد كبيانات JSON للموقع
        res.json({ success: true, balance: formattedBalance });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// تشغيل الخادم على المنفذ 3000
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 الخادم يعمل بنجاح! يمكنك جلب البيانات من: http://localhost:${PORT}/api/balance`);
});
