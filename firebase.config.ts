
// هذا الملف يحتوي على إعدادات الاتصال بـ Firebase
// ملاحظة: يجب استبدال القيم أدناه ببيانات مشروعك من Firebase Console
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "arkan-pos.firebaseapp.com",
  projectId: "arkan-pos",
  storageBucket: "arkan-pos.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};

// في بيئة الإنتاج، نستخدم هذه القيم لربط الـ Frontend بالـ Backend
console.log("Firebase Configuration Loaded for Project:", firebaseConfig.projectId);
