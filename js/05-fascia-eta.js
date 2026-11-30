// Traccia 05 · La fascia d'età
// La consegna è nel README, alla voce "05 · La fascia d'età".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?
  Di quali dati ha bisogno?
  Deve restituire qualcosa?
  Di che tipo?

  STEPS
  1 -creiamo la funzione controllando che sia un numero valido
  2 -impostiamo bene i confini per ogni eta 
  3 -ritorniamo il valore dell'eta 
*/

// # La funzione
function trovaFasciaEta(eta) {
  if (Number.isNaN(eta) || eta < 0 || eta > 110) return "Età non valida";
  if (eta < 18) return "Minorenne";
  if (eta <= 35) return "Giovane Adulto";
  if (eta <= 60) return "Adulto";
  return "Senior";
}

const etaDatoDaUtente = parseInt(prompt(`dimmi la tua eta`));
console.log(trovaFasciaEta(etaDatoDaUtente));
// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

