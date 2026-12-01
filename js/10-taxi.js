// Traccia 10 · Il taxi di notte
// La consegna è nel README, alla voce "10 · Il taxi di notte".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?
  Di quali dati ha bisogno?
  Deve restituire qualcosa?
  Di che tipo?

  STEPS
  1 -andiamo a controllare una funzoione dentro l'altra
  2 -vediamo se il prezzo e base oppure e incrementato
  3 -chiediamo e restituiamo il valore
*/

// # Le funzioni
function verificaOraNotturna(ora) {
  return ora >= 0 && ora <= 5;
}

function calcolaTotaleCorsa(prezzoBase, oraPartenza, oraArrivo) {
  if (verificaOraNotturna(oraPartenza) || verificaOraNotturna(oraArrivo)) {
    return prezzoBase + 5;
  }
  return prezzoBase;
}

const prezzo = Number(prompt("Prezzo base della corsa (€)?"));
const oraPartenza = Number(prompt("Ora di partenza (0-23)?"));
const oraArrivo = Number(prompt("Ora di arrivo (0-23)?"));

console.log(`Totale: ${calcolaTotaleCorsa(prezzo, oraPartenza, oraArrivo)} €`);

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

