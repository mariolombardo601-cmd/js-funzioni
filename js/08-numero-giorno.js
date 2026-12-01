// Traccia 08 · Dal nome al numero del giorno
// La consegna è nel README, alla voce "08 · Dal nome al numero del giorno".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?
  Di quali dati ha bisogno?
  Deve restituire qualcosa?
  Di che tipo?

  STEPS
  1 -creiamo un array con i giorni 
  2 -creiamo la funzione che si basi sulla lunghezza dell'array
  3 -mostraimo a schermo il risultato dopo il numero della funzione
*/

// # La funzione
const giorni = ["Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato", "Domenica"];

function trovaNumeroGiorno(nome) {
  for (let i = 0; i < giorni.length; i++) {
    if (giorni[i] === nome) {
      return i + 1;
    }
  }
  return 0;
}

const nomeGiorno = prompt("Che giorno è?");
console.log(trovaNumeroGiorno(nomeGiorno));

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

