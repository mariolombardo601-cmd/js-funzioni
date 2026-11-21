// Traccia 01 · Lo stato della spedizione
// La consegna è nel README, alla voce "01 · Lo stato della spedizione".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?
  Di quali dati ha bisogno?
  Deve restituire qualcosa?
  Di che tipo?

  STEPS
  1 -
  2 -
  3 -
*/

// # La funzione
function trovaStatoSpedizione(codice) {
  if (codice === 1) return "In elaborazione";
  else if (codice === 2) return "Spedito";
  else if (codice === 3) return "Consegnato";
  else return "Stato sconosciuto";
}

const codiceDatoDaUtente = parseInt(prompt(`Dimmi codice stato della tua spedizione`));
console.log(trovaStatoSpedizione(codiceDatoDaUtente));