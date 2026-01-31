// main.js - الكود الرئيسي لتشغيل الموقع

// تهيئة الموقع عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    console.log('منصة نفسيتي - جاهزة للتشغيل');
    
    // تهيئة جميع الوظائف
    initializeWebsite();
});

function initializeWebsite() {
    // تحميل البيانات الديناميكية
    loadDynamicContent();
    
    // إعداد النماذج والأحداث
    setupFormsAndEvents();
    
    // إعداد الوضع الليلي
    setupDarkMode();
    
    // إعداد السنة الحالية
    setCurrentYear();
    
    // إعداد رسالة الترحيب
    showWelcomeMessage();
}

// 1. تحميل المحتوى الديناميكي
function loadDynamicContent() {
    // تحميل الخدمات
    if (typeof servicesData !== 'undefined') { //بفحص اذا البيانات موجودة ولا لا حتى م يصير خطا
        loadServices();
    }
    
    // تحميل المقالات
    if (typeof articlesData !== 'undefined') { //بفحص اذا البيانات موجودة ولا لا حتى م يصير خطا
        loadArticles();
        setupArticleFilters();
    }
    
    // تحميل المتخصصين
    if (typeof therapistsData !== 'undefined') { //بفحص اذا البيانات موجودة ولا لا حتى م يصير خطا
        loadTherapists(); //تحميل المتخصصين
    }
    
    // تحميل الفيديوهات
    if (typeof videosData !== 'undefined') { //بفحص اذا البيانات موجودة ولا لا حتى م يصير خطا
        loadVideos(); //تحميل الفيديوهات
    }
    
    // تحميل الأسئلة الشائعة
    if (typeof faqData !== 'undefined') { //بفحص اذا البيانات موجودة ولا لا حتى م يصير خطا
        loadFAQ(); //تحميل الاسئلة
    }
}

// 2. تحميل الخدمات
function loadServices() { //دالة عرض الخدمات
    const container = document.getElementById('services-container'); //جلب العنصر الي عنحط فيه الخدمات
    if (!container) return; //اذا العنصر مش موجود اطلع من الدالة فوورا
    
    container.innerHTML = ''; //تفريغ المحتوى القديم
    
    servicesData.forEach(service => { //لف على كل خدمة داخل السيرفر داتا
         //انشاء كود htmlديناميكي 
        const serviceHTML = ` 
            <div class="col-md-6 col-lg-4 mb-4">
                <div class="card h-100 service-card">
                    <div class="card-body text-center">
                        <div class="service-icon mb-3">
                            <i class="${service.icon} fa-3x text-primary"></i>
                        </div>
                        <h4 class="card-title">${service.title}</h4>
                        <p class="card-text">${service.description}</p>
                        <div class="service-details mt-3">
                            <span class="badge bg-primary me-2">${service.duration}</span>
                            <span class="badge bg-success">${service.price}</span>
                        </div>
                        <button class="btn btn-outline-primary mt-3 book-service-btn" 
                                data-service="${service.title}">
                            <i class="fas fa-calendar-plus me-2"></i>احجز الآن
                        </button>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += serviceHTML; //اضافة الخدمة للصفحة
    });
}

// 3. تحميل المقالات مع الفلترة
function loadArticles(filter = 'all') { //دالة تحميل المقالات تستقبل المتغير القيمة الافترضية اله all
    const container = document.getElementById('articles-container'); //جلب العنصر من الصفحة وهو المكان الي رح تنعرض فيه المقالات
    if (!container) return; //فحص اذا العنصر غير موجود اطلع من الدالة منعا للاخطاء
    
    container.innerHTML = ''; //تفريغ المحتوى الحالي حتى لاتتكرر المقاللات عند اعادة التحميل
    
    let filteredArticles = articlesData; //انشاء متغير بالبداية يحتوي كل المقالات
    if (filter !== 'all') { //اذا المستخدم اختار تصنيف مش الكل 
        filteredArticles = articlesData.filter(article => article.category === filter); //فلترة للمقالات بنجيب بس المقالات الي تصنيفها category مساوي للتصنيف المختار
    }
    
    filteredArticles.forEach(article => { //بنلف على كل مقال بعد الفلترة 
        //انشاء html ديناميكي
        const articleHTML = ` 
            <div class="col-md-6 col-lg-4 mb-4" data-category="${article.category}">
                <div class="card h-100 article-card">
                    <div class="card-body">
                        <span class="badge bg-primary mb-2">${article.category === 'anxiety' ? 'القلق' : //لعرض نوع المقال 
                            article.category === 'depression' ? 'الاكتئاب' : 
                            article.category === 'trauma' ? 'الصدمات' : 'دعم الأطفال'}</span>
                        <h5 class="card-title">${article.title}</h5>
                        <p class="card-text">${article.content}</p>
                        <div class="article-meta d-flex justify-content-between mt-3">
                            <small class="text-muted"><i class="far fa-calendar me-1"></i>${article.date}</small>
                            <small class="text-muted"><i class="far fa-clock me-1"></i>${article.readTime}</small>
                        </div>
                        <button class="btn btn-sm btn-outline-primary mt-3 read-more-btn" 
                                data-id="${article.id}">
                            <i class="fas fa-book-open me-1"></i>قراءة المزيد
                        </button>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += articleHTML; //اضافة المقال للواجهة
    });
}

// 4. إعداد فلاتر المقالات
function setupArticleFilters() { //دالة لتفعيل ازرار الفلترة
    const filterButtons = document.querySelectorAll('.filter-article');  //جلب جميع الازرار الي عند كلاس فلتر ارتكل
    
    filterButtons.forEach(button => { //نلف على كل لازرار
        button.addEventListener('click', function() { //اضافة حدث لما المستخدم يضغط على الزر
            // إزالة النشاط من جميع الأزرار
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // إضافة النشاط للزر المختار
            this.classList.add('active');
            
            // تحميل المقالات المفلترة
            const category = this.getAttribute('data-category');
            loadArticles(category); //اعادة تحميل المقالات حسب التصنيف المختار
        });
    });
}

// 5. تحميل المتخصصين
function loadTherapists() { //دالةة عرض المعالجين
    const container = document.getElementById('therapists-container'); //جلب المكان الي رح تنعرض فيه البطاقات
    if (!container) return; //حماية من الخطا
    
    container.innerHTML = ''; //تفريغ المحتوي
    
    therapistsData.forEach(therapist => { //لف على كل معالج
        const stars = generateStars(therapist.rating); //توليد نجوم التقييم حسب الرقم
        //التخصص-نبذة مختصرة-ايقونة طبيب نفسي- المعالج-عرض النجوم-تخزين اسم المعالج
        const therapistHTML = `
            <div class="col-md-6 col-lg-3 mb-4">
                <div class="card h-100 text-center therapist-card">
                    <div class="card-body">
                        <div class="therapist-img-container mb-3">
                            <div class="therapist-img-placeholder">
                                <i class="fas fa-user-md fa-4x text-primary"></i>
                            </div>
                        </div>
                        <h5 class="card-title">${therapist.name}</h5>
                        <p class="text-primary fw-semibold">${therapist.specialization}</p>
                        <p class="card-text small">${therapist.bio}</p>
                        <div class="therapist-info mt-3">
                            <div class="rating mb-2">
                                ${stars}
                                <span class="text-muted ms-1">(${therapist.rating})</span>
                            </div>
                            <div class="therapist-stats d-flex justify-content-around">
                                <span class="text-muted small">
                                    <i class="fas fa-briefcase me-1"></i>${therapist.experience}
                                </span>
                                <span class="text-muted small">
                                    <i class="fas fa-users me-1"></i>${therapist.sessions}+
                                </span>
                            </div>
                        </div>
                        <button class="btn btn-primary mt-3 book-therapist-btn" 
                                data-therapist="${therapist.name}">
                            <i class="fas fa-calendar-alt me-2"></i>حجز موعد
                        </button>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += therapistHTML; //اضافة البطاقة للواجهة
    });
}

// 6. توليد النجوم للتقييم
function generateStars(rating) { //دالة تستقبل رقم التقييم
    let starsHTML = ''; //متغير لتجميع html النجوم
    const fullStars = Math.floor(rating); //عدد النجوم الكاملة
    const hasHalfStar = rating % 1 >= 0.5; //هل في نصف نجمة
    
    for (let i = 0; i < 5; i++) { //نكرر 5 مرات 5 نجوم
        if (i < fullStars) { //اذا لازم تكون نجمة كاملة
            starsHTML += '<i class="fas fa-star text-warning"></i>';
        } else if (i === fullStars && hasHalfStar) { //اذا نصف نجمة
            starsHTML += '<i class="fas fa-star-half-alt text-warning"></i>';
        } else {
            starsHTML += '<i class="far fa-star text-warning"></i>';
        }
    }
    
    return starsHTML; //ارجاع النجوم الجاهزة
}

// 7. تحميل الفيديوهات
function loadVideos() { //دالة عرض الفيديوهات بالصفحة
    const playlist = document.getElementById('video-playlist'); //جلب عناصرhtmlالي عحط فيهم الفيديوهات
    if (!playlist) return; //لو العنصر مش موجود بالصفحة وقف تنفيذ الدالة حماية من الخطا
    
    playlist.innerHTML = ''; //تفريغ المحتوى القديم لاعادة تحميله من جديد
    
    videosData.forEach(video => { // بنلف على مصفوفة كل عنصر فيها فيديو
        // - مدة الفيديو - عنوانا الفيديوتقسيم بوتستراب 2 فيديو للموبايل 3 بالديسكتوب- 
        // -عدد المشاهدات مع تنسيق -كرت الفيديو وتخزين رابط الفيديو - صورة مصغرة للفيديو- ايقونة تشغيل فوق الصورة
        const videoHTML = `
            <div class="col-md-6 col-lg-4 mb-4">
                <div class="card video-card" data-video="${video.source}">
                    <div class="video-thumbnail position-relative">
                        <img src="${video.thumbnail}"
                        class="video-thumbnail-img w-100" alt="${video.title}"
                             style="height: 200px; object-fit:cover;">
                        <div class="play-icon-overlay position-absolute top-50 start-50 translate-middle">
                            <i class="fas fa-play-circle fa-3x text-white opacity-75"></i>
                        </div>
                            <i class="fas fa-play-circle fa-3x text-primary"></i>
                        </div>
                        <div class="video-duration position-absolute bottom-0 start-0 m-2">
                            <span class="badge bg-dark">${video.duration}</span>
                        </div>
                    </div>
                    <div class="card-body">
                        <h6 class="card-title">${video.title}</h6>
                        <div class="video-meta d-flex justify-content-between">
                            <small class="text-muted">
                                <i class="fas fa-eye me-1"></i>${video.views.toLocaleString()}
                            </small>
                            <small class="text-muted">${video.category}</small>
                        </div>
                    </div>
                </div>
            </div>
        `;
        playlist.innerHTML += videoHTML; //اضافة الفيديو للواجهة
    });
    
    // إضافة أحداث النقر على الفيديوهات
    setupVideoPlaylist();
}

// 8. إعداد تشغيل الفيديوهات
function setupVideoPlaylist() { //دالة تشغيل الفيديو
    const videoCards = document.querySelectorAll('.video-card'); //بنجيب كل كروت الفيديو
    const mainVideo = document.getElementById('mainVideo'); //الفيديو الرئيسي الي راح يشتغل
    
    if (!mainVideo) return; // لو الفيديو الرئيسي مش موجود.وقف
    
    videoCards.forEach(card => {
        card.addEventListener('click', function() { //لما نضغظ على الفيديو 
            const videoSource = this.getAttribute('data-video'); //نجيب رابط الفيديو المخزن
            
            // تحديث مصدر الفيديو الرئيسي
            mainVideo.querySelector('source').src = videoSource;
            mainVideo.load();
            
            // تحديث الفيديو النشط
            videoCards.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            
            // تشغيل الفيديو
            mainVideo.play().catch(e => console.log('حدث خطأ في تشغيل الفيديو:', e));
        });
    });
}

// 9. تحميل الأسئلة الشائعة
function loadFAQ() {  //دالة تحميل وعرض الاسئلة الشائعة
    const accordion = document.getElementById('faqAccordion'); //بنجيب عنصر الاكوردينق الي راح يحتوي كل الاسئلة
    if (!accordion) return; //لو العنصر مش موجود بوقف تنفيذ الدالة حتى ما يصير خطا
    
    accordion.innerHTML = ''; //نفرغ محتوى الاسئلة القديم
    
    faqData.forEach((faq, index) => { //بنلف على المصفوفة سؤال واحد-رقم السؤال
         //نبدا نبني كودhtmlديناميكي للسؤال
         //عنصر واحد من اكوردينق - راس السؤال  زر السؤال اول سؤال مفتوح الباقي مغلق-
         //-ربط الزر بالمجتوى الخاص بالسؤال- خصائص بوتستراب تجعل الزر يفتح ويغلق
         //خاصية وصول اذا مفتوح صح اذا مغلق خطا نص السؤال نفسه

        //محتوى الاجابة - اول سؤال يظهر الباقي مخفي-سؤال واحد مفتوح- نص الاجابة- 
        const faqHTML = `
            <div class="accordion-item">
                <h2 class="accordion-header" id="faqHeading${faq.id}">
                    <button class="accordion-button ${index === 0 ? '' : 'collapsed'}" 
                            type="button" 
                            data-bs-toggle="collapse" 
                            data-bs-target="#faqCollapse${faq.id}"
                            aria-expanded="${index === 0 ? 'true' : 'false'}"
                            aria-controls="faqCollapse${faq.id}">
                        ${faq.question}
                    </button>
                </h2>
                <div id="faqCollapse${faq.id}" 
                     class="accordion-collapse collapse ${index === 0 ? 'show' : ''}" 
                     aria-labelledby="faqHeading${faq.id}"
                     data-bs-parent="#faqAccordion">
                    <div class="accordion-body">
                        ${faq.answer}
                    </div>
                </div>
            </div>
        `;
        accordion.innerHTML += faqHTML; //اضافة السؤال للواجهة
    });
}

// 10. إعداد النماذج والأحداث
function setupFormsAndEvents() { //دالة مسؤولة عن ربط النماذج ازرار الحجز وازرار قراءة المقال 
    // نموذج الحجز
    const sessionForm = document.getElementById('sessionForm'); 
    if (sessionForm) { //اذا النموذج موجود
        sessionForm.addEventListener('submit', handleFormSubmit); //  handleFormSubmit عند الارسال شغل
    }
    
    // أزرار الحجز من الخدمات
    document.addEventListener('click', function(e) { //نستمع لاي نقرة بالصفحة كلها
        if (e.target.closest('.book-service-btn')) { //لو النقرة على زر حجز خدمة
            const service = e.target.closest('.book-service-btn').getAttribute('data-service'); //جلب اسم الخدمة 
            handleServiceBooking(service); //نرسل المستخدم لنموذج الحجز
        }
        
        if (e.target.closest('.book-therapist-btn')) { //لو الزر خاص بحجز معالج
            const therapist = e.target.closest('.book-therapist-btn').getAttribute('data-therapist'); //جلب اسم المعالج
            handleTherapistBooking(therapist); //معالجة اختيار المعالج
        }
        
        if (e.target.closest('.read-more-btn')) { //لو الزر اقرا المزيد
            const articleId = e.target.closest('.read-more-btn').getAttribute('data-id'); //فتح تفاصيل المقال
            showArticleDetails(articleId);
        }
    });
    
    // التحقق من النموذج
    setupFormValidation();
}

// 11. معالجة إرسال النموذج
function handleFormSubmit(event) {
    event.preventDefault(); //منع اعادة تحميل الصفحة
    
    const form = event.target; //النموذج بنفسه
    const formData = { //تجميع بيانات المستخدم من الحقول
        name: document.getElementById('fullName').value, //الاسم
        phone: document.getElementById('phone').value, //الهاتف
        email: document.getElementById('email').value, //الايميل
        sessionType: document.getElementById('sessionType').value, //نوع الجلسة
        message: document.getElementById('message').value, //رسالة
        timestamp: new Date().toISOString() //تاريخ ووقت الارسال
    };
    
    // التحقق من البيانات
    if (!formData.name || !formData.phone || !formData.sessionType) { //تحقق من الحقول المطلوبة
        showAlert('يرجى ملء جميع الحقول المطلوبة', 'error'); //اظهار رسالة خطا وايقاف الارسال
        return;
    }
    
    // التحقق من الموافقة على الشروط
    if (!document.getElementById('agreeTerms').checked) { 
        showAlert('يجب الموافقة على شروط الخصوصية والاستخدام', 'error'); //اظهار رسالة الخطا
        return; //وقف تنفيذ الدالة
    }
    
    // عرض حالة التحميل
    const submitBtn = form.querySelector('button[type="submit"]'); //نجيب زر الارسال من داخل النموذج
    const originalText = submitBtn.innerHTML; //نحفظ النص الاصلي للزر
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>جاري الإرسال...'; //نغير شكل الزر مع نص جاري الارسال
    submitBtn.disabled = true; //تعطيل الزر منع المستخدم من ان يضغط الزر اكثر من مرة
    
    // محاكاة إرسال البيانات (في الواقع ستكون طلب AJAX)
    setTimeout(() => {
        // حفظ البيانات في localStorage (مؤقت)
        saveAppointment(formData);
        
        // عرض رسالة النجاح
        showAlert('شكراً ${formData.name}! تم استلام طلبك بنجاح. سنتواصل معك خلال 24 ساعة على الرقم ${formData.phone}.', 'success');
        
        // إعادة تعيين النموذج
        form.reset();
        form.classList.remove('was-validated'); //بنشيل تنسيقات التحقق
        
        // بيرجع لوضعه الطبيعي استعادة الزر
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // تحديث الإحصائيات
        updateAppointmentStats(); 
    }, 2000); //نهاية التاخير ثانيتين
}

// 12. حفظ الموعد
function saveAppointment(appointment) { //دالة مسؤولة عن تخزين الموعد
    let appointments = JSON.parse(localStorage.getItem('nafsyati_appointments') || '[]'); //بنجيب المواعيد القديمة لو مش موجودة مصفوفة فاضية
    appointment.id = Date.now(); //بنعطي كل موعدidفريد
    appointment.status = 'pending'; //حالة الموعد قيد الانتظار
    appointments.push(appointment); //نضيف الموعد الجديد
    localStorage.setItem('nafsyati_appointments', JSON.stringify(appointments)); //نجفظ البيانات بشكل دائم بالمتصفح
}

// 13. تحديث إحصائيات المواعيد
function updateAppointmentStats() { //دالة عرض عدد المواعيد
    const appointments = JSON.parse(localStorage.getItem('nafsyati_appointments') || '[]'); //بنجيب كل المواعيد
    console.log('إجمالي المواعيد المحفوظة: ${appointments.length}'); //نطبع عددهم في كونسول
}

// 14. معالجة حجز الخدمة
function handleServiceBooking(service) { //دالة تنفذ عند الظغط على زر احجز الخدمة
    // تعيين نوع الخدمة في النموذج
    const sessionType = document.getElementById('sessionType'); //بنجيب حقل نوع الجلسة من نموذج الحجز
    if (sessionType) { //اذا الحقل موجود
        sessionType.value = service; //بحط فيه اسم الخدمة الي المستخدم اختارها تلقائي
    }
    
    // التمرير لنموذج الاتصال
    const contactSection = document.getElementById('contact'); //بنجيب نموذج سكشن التواصل-الحجز
    if (contactSection) { //نتاكد انو القسم موجود بالصفحة
        const headerHeight = document.querySelector('header').offsetHeight; // بنحسب ارتفاع الهيدر حتى م يغطي الهيدر النموذج بعد التمرير
        const contactPosition = contactSection.offsetTop - headerHeight; //نحسب مكان سكشن الاتصال الحقيقي مع طرح ارتفاع الهيدر
        
        window.scrollTo({
            top: contactPosition,
            behavior: 'smooth'  //تمرير ناعم -حتى المستخدم ينتقل تلقائيا لنموذج الحجز
        });
    }
    
    // عرض رسالة تأكيد
    showAlert('تم اختيار خدمة: ${service}. يرجى إكمال بيانات الحجز.', 'info');
}

// 15. معالجة حجز المعالج
function handleTherapistBooking(therapist) { //دالة تنفذ عندما يضغط المستخدم على زر احجز مع المعالج
    //المتغير therapist يحتوي اسم المعالج المختار
    showAlert('سيتم تخصيص ${therapist} لخدمتك. يرجى إكمال بيانات الحجز.', 'info'); //نعرض اشعار من نوع انفو 
    
    // التركيز على حقل الاسم
    const nameField = document.getElementById('fullName'); //بنجيب حقل الاسم الكامل من النموذج
    if (nameField) { //اذا الحقل موجود
        nameField.focus(); //بنخلي المؤشر علبه مباشرة
    }
}

// 16. عرض تفاصيل المقال
function showArticleDetails(articleId) { //دالة تنفذ عند ضغظ المستخدم على زر اقرا المزيد
    const article = articlesData.find(a => a.id == articleId); //البحث داخل المصفوفة عن المقال المطلوب
    if (!article) return; //اذا المقال مش موجود وقف التنفيذ حتى م يحصل خطا
    
    // إنشاء مودل لعرض المقال
    //انشاء مودل بوتستراب - اضافة حركة ناعمة-  -عنوان المودل يساوي عنوان المقال -زر لاغلاق المودل 
    //جسم المودل -تصنيف المقال حسب نوعه
    const modalHTML = `
        <div class="modal fade" id="articleModal" tabindex="-1">
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">${article.title}</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="article-category mb-3">
                            <span class="badge bg-primary">${article.category === 'anxiety' ? 'القلق' : //تصنيف المقال حسب نوعه  القلق
                                article.category === 'depression' ? 'الاكتئاب' :  //الاكتئاب الصدمات غير هيك دعم الاطفال
                                article.category === 'trauma' ? 'الصدمات' : 'دعم الأطفال'}</span>
                        </div>
                        <div class="article-content">
                            <p>${article.content}</p>
                            <p>هذا هو محتوى المقال الكامل الذي يوفر معلومات قيمة ودعم نفسي للمحتاجين.</p>
                        </div>
                        <div class="article-footer mt-4">
                            <div class="d-flex justify-content-between align-items-center">
                                <div>
                                    <small class="text-muted">
                                        <i class="far fa-calendar me-1"></i>${article.date}
                                    </small>
                                </div>
                                <div>
                                    <small class="text-muted">
                                        <i class="far fa-clock me-1"></i>${article.readTime}
                                    </small>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">إغلاق</button>
                        <button type="button" class="btn btn-primary" id="shareArticleBtn">
                            <i class="fas fa-share-alt me-2"></i>مشاركة
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // إضافة المودل للصفحة
    const existingModal = document.getElementById('articleModal'); //بنبحث في الصفحة هل في عنصراسمه id articleModal
    if (existingModal) { //اذا المودل موجود 
        existingModal.remove(); //بحذفه بالكامل من الصفحة
    }
    
    document.body.insertAdjacentHTML('beforeend', modalHTML); //اضافة المودل للصفحة
    
    // فتح المودل
    const modal = new bootstrap.Modal(document.getElementById('articleModal')); //بنشىء كائن من بوتستراب مودل بمررله عنصر المودل نفسه 
    modal.show(); //يظهر المودل فوق الصفحة مع تاثير بصري والمستخدم يقدر يقرا المقال ويسكره ويضغط مشاركة
    
    // إعداد زر المشاركة
    document.getElementById('shareArticleBtn').addEventListener('click', function() { //لما المستخدم يضغط على مشاركة
        shareArticle(article); //نستدعي الدالة ونمرر لهاك كائن المقال كامل
    });
}

// 17. مشاركة المقال
function shareArticle(article) { //دالة تستدعى لما المستخدم يضغط زر مشاركة
    const shareText =' اقرأ هذا المقال: ${article.title} - منصة نفسيتي للدعم النفسي';
    const shareUrl = window.location.href; //رابط الصفحة الحالية
    
    if (navigator.share) { //نفحص هل المتصفح يدعم المشاركة الاصلية
        navigator.share({ //مشاركة
            title: article.title, //العنوان
            text: article.content.substring(0, 100) + '...', //جزء من محتوى المقال او 100 حرف
            url: shareUrl //رابط الصفحة
        }).catch(err => { //في حال فشل المشاركة
            console.log('مشاركة غير مدعومة:', err); //نطبع الخطا
            copyToClipboard('${shareText}\n${shareUrl}'); //ننسخ الرابط يدويا للحافظة كحل بديب
        });
    } else { //في حالة المتصفح لايدعم المشاركة 
        copyToClipboard('${shareText}\n${shareUrl}'); //ننسخ الرابط والنص للحافظة
    }
}

// 18. نسخ النص للحافظة
function copyToClipboard(text) { //دالة تستقبل متغير نص هو رابط المقال او نص المشاركة كامل
    navigator.clipboard.writeText(text).then(() => { // نسخ النص للحافظة ينفذ ااذا تمت عملية النسخ
        showAlert('تم نسخ الرابط للمشاركة', 'success'); //نعرض اشعار النجاح ةانه صار جاهز للمشاركة
    }).catch(err => { //لو صار خطا اثناء النسخ
        console.log('فشل في النسخ:', err); //يطبع الخطا بالكونسول للمبرمج
        showAlert('فشل في المشاركة', 'error'); //نعرض رسالة خطا للمستخدم
    });
}

// 19. إعداد الوضع الليلي
function setupDarkMode() { //دالة تفعيل وتعطيل الوضع الليلي بالموقع
    const darkModeToggle = document.getElementById('darkModeToggle'); // نحصل على الزر الذي يبدل الوضع
    if (!darkModeToggle) return; //اذا مش موجود نوقف التنفيذ
    
    // التحقق من الإعداد السابق
    const savedTheme = localStorage.getItem('nafsyati_theme'); //نقراtheme' من localStorage
    if (savedTheme === 'dark') { //اذا القيمة dark
        document.body.setAttribute('data-theme', 'dark'); // نضعdark=data-theme على ال body
        darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>'; //نغير ايقونة الشمس تبديل للوضع الفاتح
    }
    
    // حدث تغيير الوضع
    darkModeToggle.addEventListener('click', function() { // للزر عند الضغطEventListener نضيف 
        const currentTheme = document.body.getAttribute('data-theme'); //نقرا الوضع الحالي مظلم ام غير موجود
        
        if (currentTheme === 'dark') { //اذا الوضع داكن
            // تغيير للوضع الفاتح
            document.body.removeAttribute('data-theme'); //dark=data-themeازالة bodyمن
            localStorage.setItem('nafsyati_theme', 'light'); //حفظ الوضع الجديد
            this.innerHTML = '<i class="fas fa-moon"></i>'; //تغيير ايقونة الزر للقمر
        } else {
            // تغيير للوضع الداكن
            document.body.setAttribute('data-theme', 'dark'); //نضعdark=data-theme على ال body
            localStorage.setItem('nafsyati_theme', 'dark');//حفظ الوضع الجديد
            this.innerHTML = '<i class="fas fa-sun"></i>'; // تغيير ايقونة الزر للشمس
        }
    });
}

// 20. إعداد السنة الحالية
function setCurrentYear() { //دالة وضع السنة الحالية تلقائيا في اي عنصر محدد بالصفحة
    const yearElements = document.querySelectorAll('#current-year'); //نختار كل العناصر التب تحمل اي دي  current-year
    const currentYear = new Date().getFullYear(); //ناخذ السنة الحالة 
    
    yearElements.forEach(element => { //لكل عنصر
        element.textContent = currentYear; //نضع نصه  currentYear
    });
}

// 21. عرض رسالة ترحيب
function showWelcomeMessage() {
    // التحقق من أول زيارة
    if (!localStorage.getItem('nafsyati_welcome_shown')) { //تاكد انا المستخدم لم يشاهد الرسالة من قبل
        setTimeout(() => {
            showAlert('مرحباً بك في منصة نفسيتي للدعم النفسي والاجتماعي', 'info'); //عرض الرسالة
            localStorage.setItem('nafsyati_welcome_shown', 'true');
        }, 1000); //بعد ثانية وحدة
    }
}

// 22. عرض الإشعارات
function showAlert(message, type = 'info') { //دالة لعرض رسالة على الشاشة تستقبل متغيرين نص الرسالة نوع الاشعار
    const alertClass = { //نحدد كلاس البوتستراب حسب النوع
        'success': 'alert-success',
        'error': 'alert-danger',
        'warning': 'alert-warning',
        'info': 'alert-info'
    }[type] || 'alert-info'; //اذا كان نوع غير معروف نستخدم alert-info
     //اختيار لكلاس المناسب حسب نوع الرسالة
    const alertDiv = document.createElement('div'); //خلق عنصر جديد
    alertDiv.className =' alert ${alertClass} alert-dismissible fade show'; //نضيف له اصناف لاضافة زر الاغلاق -لتاثير الظهور التدريجي alert
    alertDiv.role = 'alert'; //التحديد لتسهيل الوصول لذوي الاحتياجات
    //وضع نص الرسالة داخل عنصر 
    //اضافة زر اغلاق جاهز من بوتستراب
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    //نضع الاشعار في زاوية الشاشة العليا اليمنى نرفع اندكس ليكون فوق كل العناصر -
    //نحدد عرض الاشعار والحد الاقصى له - نضيف  ظل لطيف
    alertDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        max-width: 500px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    `;
    
    document.body.appendChild(alertDiv); //اضافة العنصر للصفحة ليظهر للمستخدم
    
    // إزالة الإشعار بعد 5 ثوانٍ
    setTimeout(() => {  //دالة لتاجيل تنفيذ الكود بعد وقت محدد
        if (alertDiv.parentNode) { //تحقق اذا موجود داخل الصفحة يمنع اي خطا لو تم ازالة العنصر قبل 5 ث
            alertDiv.classList.remove('show'); // كلاس مسؤول عن ظهور الاشعار تدريجيا بازالته يبدا الشعار بالاختفاء
            setTimeout(() => { //بعد الازالة نضع تاخير 300 مللي للثانية قبل ازالة العنصر نهائيا 
                if (alertDiv.parentNode) {
                    alertDiv.parentNode.removeChild(alertDiv); //بعد انهاء التاخير 300 مللي للثانية نزيل العنصر نهائيا
                }
            }, 300);
        }
    }, 5000);
}

// 23. إعداد التحقق من النموذج
function setupFormValidation() { //دالة مهمتها التحقق من صحة النماذج قبل ارسالها
    const forms = document.querySelectorAll('.needs-validation'); //اختيار كل النماذج التي تحتوي على الكلاس..
    
    forms.forEach(form => { //التكرار على كل نموذج موجود بالصفحة
        form.addEventListener('submit', function(event) {
            //نضيف حدث عند ارسال النموذج
            //الدالة داخل الحدث تتحق من صحة النموذج قبل الارسال
            if (!form.checkValidity()) { //اذا كان النموذج غير صالح
                event.preventDefault(); //يمنع ارسال النموذج
                event.stopPropagation(); //يمنع انتقال الحدث لاحداث اخرى قد تؤثر على النموذج
            }
            
            form.classList.add('was-validated'); //اضافة كلاس للنموذجwas-validated  يستخدم لاظهار رسائل تحذير للحقول الخاطئة
        }, false);
    });
}

// 24. دعم المتصفحات القديمة
function checkBrowserCompatibility() { //دالة تحقق من دعم المتصفح لميزات معينة قبل تشغيل الكود الرئيسي
    // التحقق من دعم localStorage
    if (!window.localStorage) { //التاكد اذا كان المتصفح يدعم تخزين البيانات مؤقتا بالمتصفح 
        console.warn('localStorage غير مدعوم في هذا المتصفح'); //اذا غير مدعوم نعض تحذير في وحدة تحكم كونسول
    }
    
    // التحقق من دعم Intersection Observer
    if (!('IntersectionObserver' in window)) {
        console.warn('IntersectionObserver غير مدعوم في هذا المتصفح'); //اذا غير مدعومة نعرض تحذير في كونسول
    }
}

// التحقق من التوافق عند التحميل
checkBrowserCompatibility();