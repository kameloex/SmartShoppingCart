
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

function flipForm() {
  const formContainer = document.getElementById("formBoxContainer");
  formContainer.classList.toggle("flipped");
}

// إنشاء الأكاونتات الثلاثة عند تحميل الصفحة
function createAdminAccounts() {
  const adminAccounts = [
    {
      name: 'Admin One',
      email: 'admin1@payngo.com',
      password: 'admin123',
      role: 'admin'
    },
    {
      name: 'Admin Two',
      email: 'admin2@payngo.com', 
      password: 'admin456',
      role: 'admin'
    },
    {
      name: 'Admin Three',
      email: 'admin3@payngo.com',
      password: 'admin789', 
      role: 'admin'
    }
  ];

  // حفظ الأكاونتات في localStorage إذا لم تكن موجودة
  const existingAdmins = JSON.parse(localStorage.getItem('adminAccounts') || '[]');
  if (existingAdmins.length === 0) {
    localStorage.setItem('adminAccounts', JSON.stringify(adminAccounts));
  }
}

function handleLogin(event) {
  event.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  
  // التحقق من الأكاونتات الإدارية أولاً
  const adminAccounts = JSON.parse(localStorage.getItem('adminAccounts') || '[]');
  const adminUser = adminAccounts.find(u => u.email === email && u.password === password);
  
  if (adminUser) {
    // تسجيل دخول admin ناجح
    localStorage.setItem("userEmail", adminUser.email);
    localStorage.setItem("userName_" + adminUser.email, adminUser.name);
    localStorage.setItem("userName", adminUser.name);
    localStorage.setItem("userRole", adminUser.role);
    alert('تم تسجيل دخول المدير بنجاح!');
    window.location.href = "admin/Dashpord/index.html";
    return;
  }
  
  // التحقق من وجود المستخدم العادي في localStorage
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    // تسجيل الدخول ناجح للمستخدم العادي
    localStorage.setItem("userEmail", user.email);
    localStorage.setItem("userName_" + user.email, user.name);
    localStorage.setItem("userName", user.name);
    localStorage.setItem("user_coins_" + user.email, user.coins || 0);
    localStorage.setItem("userRole", "user");
    alert('تم تسجيل الدخول بنجاح!');
    window.location.href = "login/welcome.html";
  } else {
    // تسجيل الدخول فشل
    alert('الإيميل أو كلمة المرور غير صحيحة!');
  }
}

function handleSignup(event) {
  event.preventDefault();
  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;
  
  // التحقق من عدم وجود الإيميل مسبقاً
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const existingUser = users.find(u => u.email === email);
  
  if (existingUser) {
    alert('هذا الإيميل مسجل مسبقاً!');
    return;
  }
  
  // إضافة المستخدم الجديد
  const newUser = {
    name: name,
    email: email,
    password: password,
    coins: 0,
    createdAt: new Date().toISOString()
  };
  
  users.push(newUser);
  localStorage.setItem('users', JSON.stringify(users));
  
  // تسجيل الدخول تلقائياً
  localStorage.setItem("userEmail", email);
  localStorage.setItem("userName_" + email, name);
  localStorage.setItem("userName", name);
  localStorage.setItem("user_coins_" + email, 0);
  
  alert('تم إنشاء الحساب بنجاح!');
  window.location.href = "login/welcome.html";
}

// إنشاء الأكاونتات الإدارية عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
  createAdminAccounts();
});

