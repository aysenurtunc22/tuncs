document.addEventListener('DOMContentLoaded', () => {
    // Mobil Menü
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // 1. VKİ Hesaplayıcı & Su Hedefi Senkronizasyonu
    const heightInput = document.getElementById('heightInput');
    const weightInput = document.getElementById('weightInput');
    const heightVal = document.getElementById('heightVal');
    const weightVal = document.getElementById('weightVal');
    const bmiScore = document.getElementById('bmiScore');
    const bmiStatus = document.getElementById('bmiStatus');
    const bmiAdvice = document.getElementById('bmiAdvice');

    // Su takip değişkenleri
    let drunkGlasses = 3;
    let targetGlasses = 12;
    const waterGoalLiters = document.getElementById('waterGoalLiters');
    const waterGoalGlasses = document.getElementById('waterGoalGlasses');
    const drunkGlassesEl = document.getElementById('drunkGlasses');
    const targetGlassesDisplay = document.getElementById('targetGlassesDisplay');
    const waterWave = document.getElementById('waterWave');

    function updateHealthMetrics() {
        const h = parseInt(heightInput.value);
        const w = parseInt(weightInput.value);
        heightVal.textContent = h;
        weightVal.textContent = w;

        // VKİ Hesaplama
        const heightMeters = h / 100;
        const bmi = (w / (heightMeters * heightMeters)).toFixed(1);
        bmiScore.textContent = bmi;

        if (bmi < 18.5) {
            bmiStatus.textContent = 'Zayıf';
            bmiAdvice.textContent = 'Besin değeri yüksek, sağlıklı protein ve kompleks karbonhidratlarla dengeli kilo alımını destekleyebilirsiniz.';
        } else if (bmi < 25) {
            bmiStatus.textContent = 'Normal Kilolu';
            bmiAdvice.textContent = 'Harika! Dengeli beslenme ve düzenli hareket ile mevcut formunuzu koruyabilirsiniz.';
        } else if (bmi < 30) {
            bmiStatus.textContent = 'Fazla Kilolu';
            bmiAdvice.textContent = 'Porsiyon kontrolü, şekersiz hidrasyon ve haftalık 150 dakika tempolu yürüyüşle ideal aralığa yaklaşabilirsiniz.';
        } else {
            bmiStatus.textContent = 'Obezite Sınırı';
            bmiAdvice.textContent = 'Kişiye özel ve sürdürülebilir bir beslenme planı için bir beslenme uzmanından destek almanız önerilir.';
        }

        // Su hedefi (kilo * 35 ml)
        const liters = ((w * 35) / 1000).toFixed(1);
        targetGlasses = Math.max(6, Math.round((w * 35) / 200));
        waterGoalLiters.textContent = liters;
        waterGoalGlasses.textContent = targetGlasses;
        targetGlassesDisplay.textContent = targetGlasses;
        updateWaterVisual();
    }

    function updateWaterVisual() {
        drunkGlassesEl.textContent = drunkGlasses;
        const pct = Math.min(100, Math.round((drunkGlasses / targetGlasses) * 100));
        waterWave.style.height = pct + '%';
    }

    heightInput.addEventListener('input', updateHealthMetrics);
    weightInput.addEventListener('input', updateHealthMetrics);

    document.getElementById('addWaterBtn').addEventListener('click', () => {
        drunkGlasses++;
        updateWaterVisual();
    });

    document.getElementById('removeWaterBtn').addEventListener('click', () => {
        if (drunkGlasses > 0) {
            drunkGlasses--;
            updateWaterVisual();
        }
    });

    updateHealthMetrics();

    // 2. Yaşam Rehberi Makaleleri ve Filtreleme
    const articles = [
        {
            id: 1,
            category: 'beslenme',
            catLabel: 'Beslenme',
            icon: '🥑',
            title: 'Gökkuşağı Tabağı: Renkli Beslenmenin Gücü',
            summary: 'Farklı renkteki sebze ve meyvelerin bağışıklık sistemi ve hücre yenilenmesi üzerindeki etkileri.',
            readTime: '4 dk okuma',
            content: [
                'Doğal gıdaların renkleri, içerdikleri fitobesinlerin ve antioksidanların en güçlü göstergesidir. Tabağınızda her öğünde en az üç farklı doğal renk bulundurmak mikro besin çeşitliliğini artırır.',
                'Kırmızı sebzeler (domates, kapya biber) likopen açısından zenginken; koyu yeşil yapraklılar magnezyum, folat ve K vitamini sağlar. Mor ve mavi meyveler ise antosiyanin içeriğiyle beyin sağlığını destekler.'
            ]
        },
        {
            id: 2,
            category: 'egzersiz',
            catLabel: 'Egzersiz',
            icon: '🚶‍♀️',
            title: 'Günde 8.000 Adım ve Masa Başı Esneme Rutini',
            summary: 'Gün boyu hareketsiz kalmanın etkilerini azaltmak için uygulanabilir mikro hareket alışkanlıkları.',
            readTime: '5 dk okuma',
            content: [
                'Uzun süre oturmak kan dolaşımını yavaşlatır ve omurga sağlığını olumsuz etkiler. Her 45 dakikada bir 3 dakikalık ayağa kalkma ve omuz-boyun esnetme molası vermek metabolizmayı canlı tutar.',
                'Öğle yemeğinden sonra yapılacak 15 dakikalık hafif tempolu yürüyüş, kan şekeri dalgalanmalarını dengelemeye yardımcı olur.'
            ]
        },
        {
            id: 3,
            category: 'zihin',
            catLabel: 'Zihin & Uyku',
            icon: '🌙',
            title: 'Kaliteli Uyku İçin Akşam Dijital Detoksu',
            summary: 'Mavi ışığı azaltarak melatonin salınımını destekleyen ve derin uykuya geçişi kolaylaştıran adımlar.',
            readTime: '3 dk okuma',
            content: [
                'Yatmadan en az 60 dakika önce telefon ve bilgisayar ekranlarından uzaklaşmak, beynin uyku hormonu olan melatonini doğal ritminde salgılamasını sağlar.',
                'Oda sıcaklığını 18-20°C aralığında tutmak ve papatya veya melisa gibi kafeinsiz bitki çayları tüketmek uyku kalitesini belirgin şekilde artırır.'
            ]
        },
        {
            id: 4,
            category: 'beslenme',
            catLabel: 'Beslenme',
            icon: '🥣',
            title: 'Bağırsak Dostu Probiyotik ve Lif Dengesi',
            summary: 'İkinci beyin olarak adlandırılan bağırsak mikrobiyotasını besleyen fermente gıdalar ve prebiyotikler.',
            readTime: '4 dk okuma',
            content: [
                'Sağlıklı bir sindirim sistemi ruh halinden bağışıklığa kadar pek çok süreci yönetir. Kefir, ev yapımı yoğurt ve fermente turşular yararlı bakterileri destekler.',
                'Yulaf, keten tohumu, baklagiller ve muz gibi prebiyotik lif kaynakları ise bu yararlı bakterilerin çoğalması için gerekli zemini hazırlar.'
            ]
        },
        {
            id: 5,
            category: 'egzersiz',
            catLabel: 'Egzersiz',
            icon: '🧘',
            title: 'Sabahları 10 Dakikalık Mobilite Akışı',
            summary: 'Güne enerjik başlamak ve eklem esnekliğini artırmak için ekipmansız sabah egzersizi.',
            readTime: '4 dk okuma',
            content: [
                'Uyandıktan hemen sonra yapılan kedi-inek esnemesi, göğüs kafesi açma ve kalça mobilite hareketleri gece boyunca sertleşen kasları uyandırır.',
                'Haftada en az 2 gün vücut ağırlığıyla yapılan direnç egzersizleri ise kas kütlesini ve kemik yoğunluğunu korur.'
            ]
        },
        {
            id: 6,
            category: 'zihin',
            catLabel: 'Zihin & Uyku',
            icon: '📓',
            title: 'Stres Yönetimi İçin Şükran ve Farkındalık Günlüğü',
            summary: 'Zihinsel yükü hafifletmek ve günün olumlu anlarına odaklanmak için 5 dakikalık yazma pratiği.',
            readTime: '3 dk okuma',
            content: [
                'Her akşam yatmadan önce o gün minnettar olduğunuz 3 küçük detayı not almak, beynin tehdit odaklı düşünce döngüsünü kırarak kortizol seviyesini düşürür.',
                'Düşünceleri kağıda dökmek zihinsel berraklık sağlar ve ertesi güne daha sakin bir başlangıç yapmanıza yardımcı olur.'
            ]
        }
    ];

    const articlesGrid = document.getElementById('articlesGrid');
    const filterTabs = document.getElementById('filterTabs');

    function renderArticles(filter = 'all') {
        articlesGrid.innerHTML = '';
        const filtered = filter === 'all' ? articles : articles.filter(a => a.category === filter);

        filtered.forEach(article => {
            const card = document.createElement('article');
            card.className = 'article-card';
            card.innerHTML = `
                <div>
                    <div class="article-icon">${article.icon}</div>
                    <span class="article-cat">${article.catLabel}</span>
                    <h3>${article.title}</h3>
                    <p>${article.summary}</p>
                </div>
                <button class="read-more-btn" data-id="${article.id}">Rehberi Oku →</button>
            `;
            articlesGrid.appendChild(card);
        });

        document.querySelectorAll('.read-more-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const art = articles.find(a => a.id === parseInt(btn.dataset.id));
                openModal(art);
            });
        });
    }

    filterTabs.addEventListener('click', (e) => {
        if (e.target.classList.contains('tab-btn')) {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderArticles(e.target.dataset.filter);
        }
    });

    // Modal İşlemleri
    const modal = document.getElementById('articleModal');
    const closeModalBtn = document.getElementById('closeModalBtn');

    function openModal(article) {
        document.getElementById('modalCategory').textContent = article.catLabel;
        document.getElementById('modalTitle').textContent = article.title;
        document.getElementById('modalMeta').textContent = article.readTime;
        document.getElementById('modalBody').innerHTML = article.content.map(p => `<p>${p}</p>`).join('');
        modal.classList.add('open');
    }

    closeModalBtn.addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('open');
    });

    renderArticles();

    // 3. 4-7-8 Nefes Egzersizi
    const toggleBreathingBtn = document.getElementById('toggleBreathingBtn');
    const breathCircle = document.getElementById('breathCircle');
    const breathInstruction = document.getElementById('breathInstruction');
    const breathTimer = document.getElementById('breathTimer');
    let breathingInterval = null;
    let isBreathing = false;

    function startBreathingCycle() {
        let phase = 0; // 0: inhale (4s), 1: hold (7s), 2: exhale (8s)
        let secondsLeft = 4;

        function setPhase(p) {
            breathCircle.classList.remove('inhale', 'hold', 'exhale');
            if (p === 0) {
                breathCircle.classList.add('inhale');
                breathInstruction.textContent = 'Nefes Al';
                secondsLeft = 4;
            } else if (p === 1) {
                breathCircle.classList.add('hold');
                breathInstruction.textContent = 'Tut';
                secondsLeft = 7;
            } else {
                breathCircle.classList.add('exhale');
                breathInstruction.textContent = 'Yavaşça Ver';
                secondsLeft = 8;
            }
            breathTimer.textContent = secondsLeft + ' sn';
        }

        setPhase(0);
        breathingInterval = setInterval(() => {
            secondsLeft--;
            if (secondsLeft <= 0) {
                phase = (phase + 1) % 3;
                setPhase(phase);
            } else {
                breathTimer.textContent = secondsLeft + ' sn';
            }
        }, 1000);
    }

    toggleBreathingBtn.addEventListener('click', () => {
        if (!isBreathing) {
            isBreathing = true;
            toggleBreathingBtn.textContent = 'Egzersizi Durdur';
            startBreathingCycle();
        } else {
            isBreathing = false;
            clearInterval(breathingInterval);
            toggleBreathingBtn.textContent = 'Egzersizi Başlat';
            breathCircle.classList.remove('inhale', 'hold', 'exhale');
            breathInstruction.textContent = 'Hazır';
            breathTimer.textContent = 'Başlamak için tıklayın';
        }
    });

    // 4. Günlük Alışkanlık Listesi
    let habits = [
        { id: 1, text: 'Güne 1 büyük bardak su içerek başla', completed: true },
        { id: 2, text: 'En az 30 dakika açık havada yürüyüş yap', completed: false },
        { id: 3, text: 'Öğünlerde işlenmemiş ve renkli sebzelere yer ver', completed: false },
        { id: 4, text: 'Uyumadan 1 saat önce ekranları kapat', completed: false }
    ];

    const habitList = document.getElementById('habitList');
    const habitPercent = document.getElementById('habitPercent');
    const habitBarFill = document.getElementById('habitBarFill');
    const newHabitInput = document.getElementById('newHabitInput');
    const addHabitBtn = document.getElementById('addHabitBtn');

    function renderHabits() {
        habitList.innerHTML = '';
        habits.forEach(habit => {
            const li = document.createElement('li');
            li.className = 'habit-item' + (habit.completed ? ' completed' : '');
            li.innerHTML = `
                <label class="habit-label">
                    <input type="checkbox" ${habit.completed ? 'checked' : ''} data-id="${habit.id}">
                    <span>${habit.text}</span>
                </label>
                <button class="delete-habit" data-id="${habit.id}" title="Sil">✕</button>
            `;
            habitList.appendChild(li);
        });

        const completedCount = habits.filter(h => h.completed).length;
        const pct = habits.length === 0 ? 0 : Math.round((completedCount / habits.length) * 100);
        habitPercent.textContent = pct + '%';
        habitBarFill.style.width = pct + '%';
    }

    habitList.addEventListener('change', (e) => {
        if (e.target.type === 'checkbox') {
            const id = parseInt(e.target.dataset.id);
            const habit = habits.find(h => h.id === id);
            if (habit) habit.completed = e.target.checked;
            renderHabits();
        }
    });

    habitList.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-habit')) {
            const id = parseInt(e.target.dataset.id);
            habits = habits.filter(h => h.id !== id);
            renderHabits();
        }
    });

    function addNewHabit() {
        const text = newHabitInput.value.trim();
        if (text) {
            habits.push({ id: Date.now(), text, completed: false });
            newHabitInput.value = '';
            renderHabits();
        }
    }

    addHabitBtn.addEventListener('click', addNewHabit);
    newHabitInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addNewHabit();
    });

    renderHabits();
});
