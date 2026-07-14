import { useState, useEffect } from 'react';
import './App.css'; // إذا كان لديك ملف تنسيق

function App() {
  // إنشاء متغيرات لحفظ حالة البيانات (الرصيد، التحميل، الأخطاء)
  const [balance, setBalance] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // دالة جلب الرصيد من الواجهة الخلفية (Backend) التي برمجناها
    const fetchBalance = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/balance");
        const data = await response.json();

        if (data.success) {
          // تقريب الرصيد إلى 4 أرقام عشرية وعرضه
          setBalance(parseFloat(data.balance).toFixed(4));
        } else {
          setError("حدث خطأ أثناء جلب الرصيد.");
        }
      } catch (err) {
        setError("لا يمكن الاتصال بالخادم. تأكد من تشغيل ملف walletManager.js");
      } finally {
        setLoading(false);
      }
    };

    fetchBalance();
  }, []);

  return (
    <div className="card">
      <h2>محفظة مؤسس الإيثريوم</h2>
      <p>الرصيد الحالي لـ Vitalik:</p>
      
      {/* عرض البيانات بناءً على الحالة الحالية */}
      {loading && <h3 style={{ color: "gray" }}>جاري التحميل... ⏳</h3>}
      {error && <h3 style={{ color: "red" }}>❌ {error}</h3>}
      {balance && <h3 style={{ color: "#4CAF50" }}>{balance} ETH</h3>}
    </div>
  );
}

export default App;
