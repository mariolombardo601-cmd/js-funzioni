// Traccia 04 · Dal voto al giudizio
// La consegna è nel README, alla voce "04 · Dal voto al giudizio".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?
  Di quali dati ha bisogno?
  Deve restituire qualcosa?
  Di che tipo?

  STEPS
  1 -prendiamo in input un valore 
  2 -lo facciammo passare da tutte le condizioni 
  3 -e chiediamo diamo tramite la funzione il risultato del voto
*/

// # La funzione
function trovaGiudizio(voto) {
  if (Number.isNaN(voto) || voto < 1 || voto > 10) return "Voto non valido";
  if (voto < 5) return "Gravemente insufficiente";
  if (voto < 6) return "Insufficiente";
  if (voto < 7) return "Sufficiente";
  if (voto < 8) return "Buono";
  return "Ottimo";
}
const votoDatoDaUtente = parseInt(prompt(`dimmi il tuo voto`));
console.log(trovaGiudizio(votoDatoDaUtente));
// # Le prove: una riga di console.log per ogni caso di "Come verifichi"



/*
function calcolaMediaPonderata(scritto, orale) {
  return (scritto + scritto + orale) / 3;
}

function trovaGiudizio(voto) {
  if (Number.isNaN(voto) || voto < 1 || voto > 10) return "Voto non valido";
  if (voto < 5) return "Gravemente insufficiente";
  if (voto < 6) return "Insufficiente";
  if (voto < 7) return "Sufficiente";
  if (voto < 8) return "Buono";
  return "Ottimo";
}

console.log(trovaGiudizio(calcolaMediaPonderata(6, 9))); */