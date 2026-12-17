const a = document.querySelector("#a");
const b = document.querySelector("#b");
const rezultat = document.querySelector("#rezultat");

document.querySelector("#zbroji").addEventListener("click", () => {
    const valA = Number(a.value);
    const valB = Number(b.value);
    
    if (a.value.trim() === "" || b.value.trim() === "" || isNaN(valA) || isNaN(valB)) {
        rezultat.textContent = "Neispravan unos";
    } else {
        rezultat.textContent = valA + valB;
    }
});

document.querySelector("#oduzmi").addEventListener("click", () => {
    const valA = Number(a.value);
    const valB = Number(b.value);
    
    if (a.value.trim() === "" || b.value.trim() === "" || isNaN(valA) || isNaN(valB)) {
        rezultat.textContent = "Neispravan unos";
    } else {
        rezultat.textContent = valA - valB;
    }
});

document.querySelector("#pomnozi").addEventListener("click", () => {
    const valA = Number(a.value);
    const valB = Number(b.value);
    
    if (a.value.trim() === "" || b.value.trim() === "" || isNaN(valA) || isNaN(valB)) {
        rezultat.textContent = "Neispravan unos";
    } else {
        rezultat.textContent = valA * valB;
    }
});

document.querySelector("#podijeli").addEventListener("click", () => {
    const valA = Number(a.value);
    const valB = Number(b.value);
    
    if (a.value.trim() === "" || b.value.trim() === "" || isNaN(valA) || isNaN(valB)) {
        rezultat.textContent = "Neispravan unos";
    } else if (valB === 0) {
        rezultat.textContent = "Dijeljenje s nulom nije dozvoljeno";
    } else {
        rezultat.textContent = valA / valB;
    }
});