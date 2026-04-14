const fs = require("fs");

// 0) Beolvasás
const sorok = fs.readFileSync("kigyok.csv", "utf-8").split(/\r?\n/).slice(1).filter(s => s.trim());
const kigyok = sorok.map(sor => {
    const [fajta, hossz, elofordulas, merges] = sor.split(";");
    return { fajta, hossz: parseInt(hossz), elofordulas, merges };
});

const mergesek = kigyok.filter(k => k.merges === "Igen");
const nemMergesek = kigyok.filter(k => k.merges === "Nem");

console.log(`0) Összesen ${kigyok.length} kígyó adata beolvasva`);
console.log(`   Közülük ${mergesek.length} mérges és ${nemMergesek.length} nem mérges`);

// 1) Teljes hossz méterben
const teljesHossz = (kigyok.reduce((s, k) => s + k.hossz, 0) / 100).toFixed(2).replace(".", ",");
console.log(`1) A kígyók teljes hossza méterben: ${teljesHossz}m`);

// 2) Leghosszabb mérges kígyó
const leghosszabb = mergesek.reduce((max, k) => k.hossz > max.hossz ? k : max);
console.log(`2) A leghosszabb mérges kígyó: ${leghosszabb.fajta} (${leghosszabb.hossz}cm)`);

// 3) Földrészek abc sorrendben
const foldresz = [...new Set(kigyok.map(k => k.elofordulas))].sort();
console.log(`3) A kígyók származási helye (abc): ${foldresz.join(", ")}`);

// 4) Véletlenszerű mérges kígyó
const veletlen = mergesek[Math.floor(Math.random() * mergesek.length)];
console.log(`4) Egy véletlen kiválasztott mérges kígyó: ${veletlen.fajta}`);
console.log(`   Származási helye ${veletlen.elofordulas}, hossza ${veletlen.hossz}cm`);

// 5) Fajok (utolsó szó) darabszáma abc sorrendben
const fajok = {};
kigyok.forEach(k => {
    const faj = k.fajta.split(" ").at(-1);
    fajok[faj] = (fajok[faj] || 0) + 1;
});
console.log("5) Adott fajhoz (abc) tartozó kígyók darabszáma:");
Object.keys(fajok).sort().forEach(faj => console.log(`   ${faj} : ${fajok[faj]} féle`));

// 6) Utolsó Mamba fajta
const mambak = kigyok.filter(k => k.fajta.split(" ").at(-1) === "Mamba");
console.log(`6) Az utolsó Mamba fajtája: ${mambak.at(-1).fajta}`);

// 7) Kobrák mentése kobra.txt fájlba
const kobrak = kigyok.filter(k => k.fajta.split(" ").at(-1) === "Kobra");
fs.writeFileSync("kobra.txt", kobrak.map(k => `${k.fajta} (${k.hossz}cm)`).join("\n") + "\n", "utf-8");
console.log("7) Minden Kobra mentve a kobra.txt fájlba");
