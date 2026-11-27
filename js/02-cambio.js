// Traccia 02 · Il cambio in aeroporto
// La consegna è nel README, alla voce "02 · Il cambio in aeroporto".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?
  Di quali dati ha bisogno?
  Deve restituire qualcosa?
  Di che tipo?

  STEPS
  1 -creiamo la funzione e con un if all'interno facciamo si che funzioni solo con i valori adeguati
  2 -dopo prendiamo in input il valore dall'utente
  3 -mostriamo con un alert il valore in dollari arrotondato alla seconda cifra decimale 
*/

// # La funzione

function calcoloDollariRicevuti(importoDaConvertire, tassoCambio, commissioneCambio) {
  if (importoDaConvertire <= commissioneCambio) {
    return 0;
  }

  return (importoDaConvertire - commissioneCambio) * tassoCambio;
}

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"
const inputUtente = parseFloat(prompt("metti gli euro da convertire"));
alert(calcoloDollariRicevuti(inputUtente, 1.08, 5).toFixed(2));
