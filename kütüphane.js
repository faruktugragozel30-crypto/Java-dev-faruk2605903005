const kitaplar = ["JS 101", "Python Başlangıç", "React Rehberi", "Node.js", "HTML & CSS"];

const liste = document.getElementById("kitapList");
kitaplar.forEach((kitap) => {
  liste.innerHTML += `<li>${kitap}</li>`;
});


const jsKitaplari = kitaplar.filter((kitap) => kitap.startsWith("JS"));
document.getElementById("jsKitaplar").textContent = "JS Kitapları: " + jsKitaplari.join(", ");


const buyukHarfKitaplar = kitaplar.map((kitap) => kitap.toUpperCase());
document.getElementById("buyukHarf").textContent = "Büyük Harf: " + buyukHarfKitaplar.join(", ");


let sayac = 0;
for (let i = 0; i < kitaplar.length; i++) {
  sayac++;
}
document.getElementById("kitapSayisi").textContent = "Toplam kitap sayısı: " + sayac;


let uzunlar = [];
for (let i = 0; i < kitaplar.length; i++) {
  if (kitaplar[i].length < 8) {
    continue;
  }
  uzunlar.push(kitaplar[i]);
}
document.getElementById("uzunKitaplar").textContent = "Uzun Kitaplar: " + uzunlar.join(", ");


const pythonKitabi = kitaplar.find((kitap) => kitap.includes("Python"));
document.getElementById("pythonKitap").textContent = "Bulunan Kitap: " + pythonKitabi;
