// il processo si divide in due fasi: una selezione dell`elemento interessato( dom traversing) e successivamente una modifica di esso (dom manipulation)
// per la selezione useremo i metodi messe a disposizione dal browser
// si parte dal nodo principale del dom che è il "Document", che è di fatto una variabile gloale
console.dir(document); // .dir mostra le proprietà  di un nodo del dom, dentro troviamo le sue info e i collegamenti a nado di figli geniotri ecc... e anche una serie di proprietà per la manipolazione di metodi e stili

const thirdTitle = document.getElementById("third-title");
console.log(thirdTitle);

const mainList = document.getElementById("lista-main");
console.log(mainList);
//selezione per classe

const headerBtns = document.getElementsByClassName("header-btn");
console.log(headerBtns);

const headerBtn = document.getElementsByClassName("header-btn")[0]; //selezioniamo il primo elemento che ci interessa
console.log(headerBtn);

const itemLists = document.getElementsByClassName("ele-lista");
console.log(itemLists);

//per avere accesso a tutti gli elementi possiamo usare solo un for
for (let i = 0; i < itemLists.length; i++) {
  const itemList = itemLists[i];
}

//-------------------------------------------------------------------------------(CSSselector)

//querySelector
const footerBtnQs = document.querySelector(".footer-btn"); // questo metodo trova solo il primo
console.log(footerBtnQs);

const mainListQs = document.querySelector("#lista-main"); // questo metodo trova solo il primo
console.log(mainListQs);

const allUls = document.querySelectorAll("ul");
console.log(allUls);

//per tutti gli elementi esclusi id meglio usare cssSelecetor

//risalire i nodi del dom
const startingPoint = itemLists[0];
console.log("risalire", startingPoint.parentNode);
console.log(startingPoint.parentNode.parentNode);

console.log("con closest", startingPoint.closest("#lista-main"));

// previous element
// next element

//-----------------------------------------------manipolazione

const h1 = document.querySelector("h1");
console.log(h1);

h1.innerText = "titolo sostitutivo"; //ho modificato il testo del titolo sulla pagina

thirdTitle.innerHTML = "ho modificato <u> anche te</u>"; //se implemento html usare questo, ho sottolineato

//gestione di classi
const spanLogo = document.querySelector("header span");
spanLogo.className = "big-andbold"; //no altre classi applicate prima!
