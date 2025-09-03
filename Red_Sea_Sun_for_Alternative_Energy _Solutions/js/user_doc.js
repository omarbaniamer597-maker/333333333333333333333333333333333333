 // إعدادات الاتصال مع نظام إدارة المستخدمين
        const USER_MANAGEMENT_DOMAIN = "https://user-management.redseasun.com";
        const SYNC_INTERVAL = 30000; // مدة المزامنة كل 30 ثانية
        
        // عناصر DOM
        const themeToggle = document.getElementById('themeToggle');
        const loginForm = document.getElementById('loginForm');
        const userDashboard = document.getElementById('userDashboard');
        const accessDenied = document.getElementById('accessDenied');
        const userInfo = document.getElementById('userInfo');
        const userName = document.getElementById('userName');
        const userRole = document.getElementById('userRole');
        const userAvatar = document.getElementById('userAvatar');
        const welcomeUserName = document.getElementById('welcomeUserName');
        const welcomeMessage = document.getElementById('welcomeMessage');
        const loginBtn = document.getElementById('loginBtn');
        const documentsGrid = document.getElementById('documentsGrid');
        const progressPercentage = document.getElementById('progressPercentage');
        const progressFill = document.getElementById('progressFill');
        const completedCount = document.getElementById('completedCount');
        const remainingCount = document.getElementById('remainingCount');
        const toast = document.getElementById('toast');
        const connectionStatus = document.getElementById('connectionStatus');
        
        // عناصر الملف الشخصي
        const profileAvatar = document.getElementById('profileAvatar');
        const profileName = document.getElementById('profileName');
        const profileUsername = document.getElementById('profileUsername');
        const profilePhone = document.getElementById('profilePhone');
        const profileAddress = document.getElementById('profileAddress');
        const profileSystemSize = document.getElementById('profileSystemSize');
        const profileSystemPrice = document.getElementById('profileSystemPrice');
        const registrationDate = document.getElementById('registrationDate');

        // المستخدم الحالي
        let currentUser = null;
        let syncInterval = null;

        // وظيفة تبديل السمة
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            if (document.body.classList.contains('dark-mode')) {
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            } else {
                themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            }
        });

        // وظيفة تسجيل الدخول
        loginBtn.addEventListener('click', () => {
            const username = document.getElementById('loginUsername').value;
            const phone = document.getElementById('loginPhone').value;
            const password = document.getElementById('loginPassword').value;
            
            if (!username || !phone || !password) {
                showToast('يرجى إدخال جميع البيانات المطلوبة', 'error');
                return;
            }
            
            // محاولة جلب بيانات المستخدم من نظام إدارة المستخدمين
            fetchUserData(username, phone, password);
        });

        // دالة للاتصال بنظام إدارة المستخدمين
        function fetchUserData(username, phone, password) {
            showConnectionStatus('جاري الاتصال بنظام إدارة المستخدمين...', 'loading');
            
            // في بيئة حقيقية، نستخدم JSONP للاتصال عبر النطاقات
            // هذا مثال محاكاة للاتصال
            setTimeout(() => {
                // محاكاة استجابة من نظام إدارة المستخدمين
                const mockResponse = {
                    success: true,
                    user: {
                        id: 1,
                        username: username,
                        password: password,
                        firstName: "أحمد",
                        lastName: "محمد",
                        phoneNumber: phone,
                        address: "شارع الملك عبد الله، عمان، الأردن",
                        systemSize: "5.5 كيلو واط",
                        systemPrice: "4,500 دينار أردني",
                        registrationDate: "2023-11-15",
                        documents: [
                            { id: 1, name: "قوشان حديث", completed: true, description: "قوشان طابو حديث للعقار" },
                            { id: 2, name: "قوشان أرض", completed: true, description: "قوشان أرض العقار الأصلي" },
                            { id: 3, name: "مخطط أراضي", completed: true, description: "مخطط توزيع الأراضي في المنطقة" },
                            { id: 4, name: "مخطط موقع تنظيمي", completed: true, description: "المخطط التنظيمي لموقع العقار" },
                            { id: 5, name: "موافقة جيران", completed: false, description: "موافقة الجيران على المشروع" },
                            { id: 6, name: "هوية المالك", completed: false, description: "صورة عن هوية المالك" },
                            { id: 7, name: "تعهد عدلي للمفوضية", completed: false, description: "تعهد عدلي مصدق من المفوضية" },
                            { id: 8, name: "أوراق الكهرباء المطلوبة", completed: false, description: "جميع الأوراق المطلوبة من شركة الكهرباء" },
                            { id: 9, name: "تفويض مصادق عليه", completed: false, description: "تفويض مصدق لشركة الكهرباء" },
                            { id: 10, name: "صورة هوية المالك", completed: false, description: "نسخة مصورة من هوية المالك" },
                            { id: 11, name: "صورة فاتورة كهرباء", completed: false, description: "صورة عن آخر فاتورة كهرباء" },
                            { id: 12, name: "عرض السعر", completed: false, description: "عرض السعر المعتمد للمشروع" },
                            { id: 13, name: "العقد", completed: false, description: "عقد تركيب النظام الشمسي" },
                            { id: 14, name: "سكتش", completed: false, description: "رسم تخطيطي لموقع التركيب" },
                            { id: 15, name: "رفع القياسات", completed: false, description: "قياسات موقع التركيب والمعاينة الفنية" }
                        ]
                    }
                };
                
                if (mockResponse.success) {
                    // حفظ بيانات المستخدم في localStorage (في الواقع سيتم استخدام نظام أمان أكثر تطوراً)
                    currentUser = mockResponse.user;
                    
                    // تحميل بيانات المستخدم
                    loadUserData(mockResponse.user);
                    showConnectionStatus('تم الاتصال بنجاح بنظام إدارة المستخدمين', 'success');
                } else {
                    showConnectionStatus('فشل في الاتصال بنظام إدارة المستخدمين', 'error');
                    loginForm.style.display = 'none';
                    userDashboard.style.display = 'none';
                    accessDenied.style.display = 'block';
                    showToast('تم رفض الوصول: المستخدم غير مسجل في النظام', 'error');
                }
            }, 1500);
        }

        // دالة لتحميل بيانات المستخدم
        function loadUserData(user) {
            currentUser = user;
            loginForm.style.display = 'none';
            accessDenied.style.display = 'none';
            userDashboard.style.display = 'block';
            userInfo.style.display = 'flex';
            
            // تحديث معلومات المستخدم في الرأس
            userName.textContent = `${user.firstName} ${user.lastName}`;
            userRole.textContent = 'عميل';
            userAvatar.textContent = `${user.firstName[0]} ${user.lastName[0]}`;
            
            // تحديث رسالة الترحيب
            welcomeUserName.textContent = `${user.firstName} ${user.lastName}`;
            welcomeMessage.textContent = 'قم بإدارة مستنداتك وتتبع تقدمك من هنا';
            
            // تحديث قسم الملف الشخصي
            profileAvatar.textContent = `${user.firstName[0]} ${user.lastName[0]}`;
            profileName.textContent = `${user.firstName} ${user.lastName}`;
            profileUsername.textContent = user.username;
            profilePhone.textContent = user.phoneNumber;
            profileAddress.textContent = user.address;
            profileSystemSize.textContent = user.systemSize;
            profileSystemPrice.textContent = user.systemPrice;
            registrationDate.textContent = user.registrationDate;
            
            // تحميل مستندات المستخدم
            loadUserDocuments();
            updateProgress();
            
            showToast(`أهلاً وسهلاً بعودتك، ${user.firstName}!`);
            
            // بدء المزامنة الدورية
            startSyncInterval();
        }

        // بدء المزامنة الدورية مع نظام إدارة المستخدمين
        function startSyncInterval() {
            if (syncInterval) clearInterval(syncInterval);
            
            syncInterval = setInterval(() => {
                if (currentUser) {
                    showConnectionStatus('جاري المزامنة مع نظام إدارة المستخدمين...', 'loading');
                    
                    // محاكاة عملية المزامنة
                    setTimeout(() => {
                        showConnectionStatus('تمت المزامنة بنجاح', 'success');
                    }, 1000);
                }
            }, SYNC_INTERVAL);
        }

        // عرض حالة الاتصال
        function showConnectionStatus(message, type) {
            connectionStatus.textContent = message;
            connectionStatus.style.display = 'block';
            
            if (type === 'success') {
                connectionStatus.className = 'connection-status connection-success';
            } else if (type === 'error') {
                connectionStatus.className = 'connection-status connection-error';
            } else {
                connectionStatus.className = 'connection-status';
            }
            
            // إخفاء رسالة الاتصال بعد 5 ثوانٍ
            setTimeout(() => {
                connectionStatus.style.display = 'none';
            }, 5000);
        }

        // تحميل مستندات المستخدم
        function loadUserDocuments() {
            documentsGrid.innerHTML = '';
            
            currentUser.documents.forEach(doc => {
                const documentCard = document.createElement('div');
                documentCard.className = 'document-card';
                
                documentCard.innerHTML = `
                    <div class="document-header">
                        <div class="document-title">${doc.name}</div>
                        <div class="document-status ${doc.completed ? 'status-completed' : 'status-pending'}">
                            <i class="fas ${doc.completed ? 'fa-check-circle' : 'fa-clock'} status-icon"></i>
                            ${doc.completed ? 'مكتمل' : 'في الانتظار'}
                        </div>
                    </div>
                    <div class="document-description">
                        ${doc.description}
                    </div>
                `;
                
                documentsGrid.appendChild(documentCard);
            });
        }

        // تحديث التقدم
        function updateProgress() {
            const completed = currentUser.documents.filter(doc => doc.completed).length;
            const total = currentUser.documents.length;
            const percentage = Math.round((completed / total) * 100);
            
            progressPercentage.textContent = `${percentage}%`;
            progressFill.style.width = `${percentage}%`;
            completedCount.textContent = completed;
            remainingCount.textContent = total - completed;
        }

        // عرض رسالة منبثقة
        function showToast(message, type = 'success') {
            toast.textContent = message;
            toast.style.backgroundColor = type === 'error' ? 'var(--card-bg)' : 'var(--card-bg)';
            toast.style.color = type === 'error' ? 'var(--danger-color)' : 'var(--success-color)';
            toast.style.borderColor = type === 'error' ? 'var(--danger-color)' : 'var(--success-color)';
            toast.classList.add('show');
            
            setTimeout(() => {
                toast.classList.remove('show');
            }, 4000);
        }

        // وظيفة تسجيل الخروج
        function logout() {
            currentUser = null;
            userDashboard.style.display = 'none';
            accessDenied.style.display = 'none';
            loginForm.style.display = 'block';
            userInfo.style.display = 'none';
            document.getElementById('loginUsername').value = '';
            document.getElementById('loginPhone').value = '';
            document.getElementById('loginPassword').value = '';
            
            // إيقاف المزامنة الدورية
            if (syncInterval) clearInterval(syncInterval);
            
            showToast('تم تسجيل خروجك بنجاح');
        }

        // العودة لتسجيل الدخول من شاشة رفض الوصول
        function goBackToLogin() {
            accessDenied.style.display = 'none';
            loginForm.style.display = 'block';
            document.getElementById('loginUsername').value = '';
            document.getElementById('loginPhone').value = '';
            document.getElementById('loginPassword').value = '';
        }

        // التحقق من وجود مستخدم مسجل سابقاً
        window.addEventListener('DOMContentLoaded', () => {
            // في التطبيق الحقيقي، يتم التحقق من الجلسة مع الخادم
            // هنا نبدأ بشاشة تسجيل الدخول
        });

        // إضافة تأثيرات بصرية عند تحميل الصفحة
        window.addEventListener('load', () => {
            document.body.style.opacity = '0';
            setTimeout(() => {
                document.body.style.transition = 'opacity 0.5s ease-in-out';
                document.body.style.opacity = '1';
            }, 100);
        });

        // إضافة مستمعي الأحداث للحقول
        document.getElementById('loginUsername').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                document.getElementById('loginPhone').focus();
            }
        });

        document.getElementById('loginPhone').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                document.getElementById('loginPassword').focus();
            }
        });

        document.getElementById('loginPassword').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                loginBtn.click();
            }
        });