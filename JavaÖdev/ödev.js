const dolarHesapla = (tl, kur) => tl / kur;

const calistir1 = () => {
    const tl = Number(document.getElementById("s1_tl").value);
    const kur = Number(document.getElementById("s1_kur").value);
    const sonuc = dolarHesapla(tl, kur);

    document.getElementById("sonuc1").innerHTML = 
        `Para: ${tl} TL <br> Dolar kuru: ${kur} TL <br> Sonuç: ${sonuc} Dolar`;
};

// 2.soru kdv
const kdvliFiyatHesapla = (fiyat, kdvOrani) => fiyat + (fiyat * kdvOrani / 100);

const calistir2 = () => {
    const fiyat = Number(document.getElementById("s2_fiyat").value);
    const kdv = Number(document.getElementById("s2_kdv").value);
    const toplam = kdvliFiyatHesapla(fiyat, kdv);

    document.getElementById("sonuc2").innerHTML = 
        `Ürün fiyatı: ${fiyat} TL <br> KDV oranı: %${kdv} <br> KDV dahil fiyat: ${toplam} TL`;
};

// 3.indirimli fiyat
const indirimHesapla = (fiyat, oran) => {
    const indirimMiktari = fiyat * (oran / 100);
    const odenecekTutar = fiyat - indirimMiktari;
    return { indirimMiktari, odenecekTutar };
};

const calistir3 = () => {
    const fiyat = Number(document.getElementById("s3_fiyat").value);
    const oran = Number(document.getElementById("s3_indirim").value);
    const sonuc = indirimHesapla(fiyat, oran);

    document.getElementById("sonuc3").innerHTML = 
        `Ürün fiyatı: ${fiyat} TL <br> İndirim oranı: %${oran} <br> İndirim miktarı: ${sonuc.indirimMiktari} TL <br> Ödenecek tutar: ${sonuc.odenecekTutar} TL`;
};

// 4.soru yakıt maliyet
const yakitMaliyetiHesapla = (mesafe, tuketim, litreFiyati) => {
    const yakitIhtiyaci = (mesafe / 100) * tuketim;
    const toplamMaliyet = yakitIhtiyaci * litreFiyati;
    return { yakitIhtiyaci, toplamMaliyet };
};

const calistir4 = () => {
    const mesafe = Number(document.getElementById("s4_mesafe").value);
    const tuketim = Number(document.getElementById("s4_tuketim").value);
    const fiyat = Number(document.getElementById("s4_fiyat").value);
    const sonuc = yakitMaliyetiHesapla(mesafe, tuketim, fiyat);

    document.getElementById("sonuc4").innerHTML = 
        `Mesafe: ${mesafe} km <br> Tüketim: ${tuketim} litre / 100 km <br> Yakıt fiyatı: ${fiyat} TL <br> Yakıt ihtiyacı: ${sonuc.yakitIhtiyaci} litre <br> Toplam maliyet: ${sonuc.toplamMaliyet} TL`;
};

// 5.soru fatura
const faturaHesapla = (kwh, birimFiyat) => kwh * birimFiyat;

const calistir5 = () => {
    const kwh = Number(document.getElementById("s5_kwh").value);
    const birim = Number(document.getElementById("s5_birim").value);
    const tutar = faturaHesapla(kwh, birim);
    const mesaj = kwh > 250 ? "Yüksek elektrik tüketimi!" : "Elektrik tüketiminiz normal.";

    document.getElementById("sonuc5").innerHTML = 
        `Toplam Fatura: ${tutar} TL <br> Durum: ${mesaj}`;
};

// 6.soru kargo ücreti
const kargoHesapla = (sepetTutari) => {
    if (sepetTutari >= 1000) return 0;
    if (sepetTutari >= 500) return 50;
    return 100;
};

const calistir6 = () => {
    const sepet = Number(document.getElementById("s6_sepet").value);
    const kargo = kargoHesapla(sepet);
    const toplam = sepet + kargo;

    document.getElementById("sonuc6").innerHTML = 
        `Sepet Tutarı: ${sepet} TL <br> Kargo Ücreti: ${kargo} TL <br> Toplam Tutar: ${toplam} TL`;
};

// 7.otopark ücreti
const otoparkUcretiHesapla = (saat) => {
    if (saat <= 2) return 50;
    if (saat <= 5) return 100;
    if (saat <= 10) return 150;
    return 200;
};

const calistir7 = () => {
    const saat = Number(document.getElementById("s7_saat").value);
    const ucret = otoparkUcretiHesapla(saat);

    document.getElementById("sonuc7").innerHTML = 
        `Kalınan Süre: ${saat} saat <br> Ödenecek Tutar: ${ucret} TL`;
};

// 8.internet kullanımı kontrol
const kalanInternetHesapla = (paket, kullanilan) => paket - kullanilan;

const kullanimDurumuBelirle = (paket, kullanilan) => {
    const yuzde = (kullanilan / paket) * 100;
    if (yuzde < 80) return "İnternet kullanımınız normal.";
    if (yuzde < 100) return "Paketiniz bitmek üzere.";
    return "İnternet paketiniz tükendi.";
};

const calistir8 = () => {
    const paket = Number(document.getElementById("s8_paket").value);
    const kullanilan = Number(document.getElementById("s8_kullanim").value);
    const kalan = kalanInternetHesapla(paket, kullanilan);
    const durum = kullanimDurumuBelirle(paket, kullanilan);

    document.getElementById("sonuc8").innerHTML = 
        `Kalan İnternet: ${kalan} GB <br> Durum: ${durum}`;
};

// 9.soru taksi
const taksiUcretiHesapla = (mesafe) => {
    const ucret = 40 + (mesafe * 25);
    return ucret < 120 ? 120 : ucret;
};

const calistir9 = () => {
    const mesafe = Number(document.getElementById("s9_mesafe").value);
    const ucret = taksiUcretiHesapla(mesafe);

    document.getElementById("sonuc9").innerHTML = 
        `Gidilen mesafe: ${mesafe} km <br> Hesaplanan ücret: ${ucret} TL`;
};

// 10.soru hesap bölme
const bahsisHesapla = (hesap, oran) => hesap * (oran / 100);
const toplamHesapBul = (hesap, bahsis) => hesap + bahsis;
const kisiBasiHesapla = (toplam, kisi) => toplam / kisi;

const calistir10 = () => {
    const hesap = Number(document.getElementById("s10_hesap").value);
    const bahsisOrani = Number(document.getElementById("s10_bahsis").value);
    const kisiSayisi = Number(document.getElementById("s10_kisi").value);

    if (kisiSayisi <= 0) {
        document.getElementById("sonuc10").innerHTML = "Hata: Kişi sayısı 0 veya negatif olamaz!";
        return;
    }

    const bahsisTutari = bahsisHesapla(hesap, bahsisOrani);
    const toplamHesap = toplamHesapBul(hesap, bahsisTutari);
    const kisiBasi = kisiBasiHesapla(toplamHesap, kisiSayisi);

    document.getElementById("sonuc10").innerHTML = 
        `Hesap: ${hesap} TL <br> Bahşiş: %${bahsisOrani} <br> Kişi sayısı: ${kisiSayisi} <br> Bahşiş tutarı: ${bahsisTutari} TL <br> Toplam hesap: ${toplamHesap} TL <br> Kişi başına: ${kisiBasi} TL`;
};