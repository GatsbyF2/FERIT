const unos = document.querySelector("#unos");
const dodaj = document.querySelector("#dodaj");
const lista = document.querySelector("#lista");

dodaj.addEventListener("click", () => {
    const text = unos.value.trim();
    if(text === "") return;
    
    const li = document.createElement("li");
    li.textContent = text;
    lista.appendChild(li);

    const x = document.createElement("button");
    x.textContent = "X";
    li.appendChild(x);

    li.addEventListener("click", () => {
        li.classList.toggle("gotovo");
    });

    x.addEventListener("click", (e) => {
        e.stopPropagation();
        li.remove();
    });
});