// Sekme (Tab) Değiştirme Fonksiyonu
function openTab(tabId) {
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => content.classList.remove('active'));

    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    document.getElementById(tabId).classList.add('active');
    event.currentTarget.classList.add('active');
}

// 1. İdame Sıvı Hesaplaması (Holliday-Segar Kuralı)
function calcIdame() {
    const weight = parseFloat(document.getElementById('weight-idame').value);
    const resultBox = document.getElementById('result-idame');

    if (isNaN(weight) || weight <= 0) {
        resultBox.innerHTML = "<span style='color:red;'>Lütfen geçerli bir kilo giriniz.</span>";
        resultBox.style.display = "block";
        return;
    }

    let dailyVolume = 0;

    if (weight <= 10) {
        dailyVolume = weight * 100;
    } else if (weight <= 20) {
        dailyVolume = 1000 + ((weight - 10) * 50);
    } else {
        dailyVolume = 1500 + ((weight - 20) * 20);
    }

    const hourlyRate = (dailyVolume / 24).toFixed(1);

    resultBox.innerHTML = `
        <h3>Sonuç:</h3>
        <p><strong>Günlük İhtiyaç:</strong> ${dailyVolume} mL/gün</p>
        <p><strong>Saatlik İnfüzyon Hızı:</strong> ${hourlyRate} mL/saat</p>
        <p><em>Not: Genellikle %5 Dekstroz ve %0.45 NaCl veya %0.9 NaCl + gerekli Potasyum (genelde 20 mEq/L) ile idame sağlanır.</em></p>
    `;
    resultBox.style.display = "block";
}

// 2. Hiponatremi Hesaplaması (Sodyum Açığı)
function calcHyponatremia() {
    const tbwFactor = parseFloat(document.getElementById('age-group-na').value);
    const weight = parseFloat(document.getElementById('weight-na').value);
    const currentNa = parseFloat(document.getElementById('current-na').value);
    const targetNa = parseFloat(document.getElementById('target-na').value);
    const fluidConcentration = parseFloat(document.getElementById('fluid-type-na').value);
    const resultBox = document.getElementById('result-na');

    if (!weight || !currentNa || !targetNa) {
        resultBox.innerHTML = "<span style='color:red;'>Lütfen tüm alanları doldurunuz.</span>";
        resultBox.style.display = "block";
        return;
    }

    // Toplam Vücut Suyu (Total Body Water)
    const tbw = weight * tbwFactor;
    
    // Na Açığı (mEq)
    const deficitNa = (targetNa - currentNa) * tbw;
    
    // Verilecek sıvının hacmi (Litre cinsinden)
    // Na Açığı / Seçilen sıvının Litresindeki Na miktarı
    const volumeLiters = deficitNa / fluidConcentration;
    const volumeMl = (volumeLiters * 1000).toFixed(0);

    const fluidName = fluidConcentration === 513 ? "%3 NaCl (Hipertonik)" : "%0.9 NaCl (İzotonik SF)";

    resultBox.innerHTML = `
        <h3>Tedavi Planı:</h3>
        <p><strong>Toplam Sodyum Açığı:</strong> ${deficitNa.toFixed(1)} mEq</p>
        <p><strong>Verilecek Sıvı:</strong> ${fluidName}</p>
        <p><strong>Gereken Toplam Hacim:</strong> ${volumeMl} mL</p>
        <hr>
        <p><strong>Semptomatik (Akut/Ciddi) Hiponatremi için:</strong> Nörolojik semptom varsa %3 NaCl ile 1-2 mEq/L/saat hızında başlanmalı ve semptomlar geçene kadar devam edilmelidir.</p>
        <p><strong>Dikkat:</strong> Kronik hiponatremide Na düzeyi 24 saatte 8 mEq/L'den fazla düzeltilmemelidir!</p>
    `;
    resultBox.style.display = "block";
}

// 3. Hipoglisemi Hesaplaması
function calcHypoglycemia() {
    const weight = parseFloat(document.getElementById('weight-glu').value);
    const dextroseType = parseInt(document.getElementById('dextrose-type').value);
    const resultBox = document.getElementById('result-glu');

    if (!weight) {
        resultBox.innerHTML = "<span style='color:red;'>Lütfen hastanın ağırlığını giriniz.</span>";
        resultBox.style.display = "block";
        return;
    }

    // Hedef: 0.25 - 0.5 gr/kg dekstroz verilmesi
    // Pratik Kural (Kural 50): Konsantrasyon x Hacim (mL) = 50 olmalı.
    // D10W için: 50 / 10 = 5 mL/kg
    // D25W için: 50 / 25 = 2 mL/kg
    // D50W için: 50 / 50 = 1 mL/kg

    const dosePerKg = 50 / dextroseType;
    const totalVolume = weight * dosePerKg;

    resultBox.innerHTML = `
        <h3>Acil Tedavi Planı:</h3>
        <p><strong>Verilecek Sıvı:</strong> Dextroz %${dextroseType}</p>
        <p><strong>Uygulama Dozu:</strong> ${dosePerKg} mL/kg</p>
        <p><strong>Toplam Hacim:</strong> <span style="font-size: 1.2em; color: var(--alert); font-weight: bold;">${totalVolume} mL</span> (IV/IO Bolus)</p>
        <p><em>Not: Uygulamadan 15-30 dakika sonra kan şekeri kontrolü yapılmalıdır. Yenidoğan ve küçük bebeklerde periferik ven hasarını önlemek için D25W veya D50W yerine D10W tercih edilmelidir.</em></p>
    `;
    resultBox.style.display = "block";
}
