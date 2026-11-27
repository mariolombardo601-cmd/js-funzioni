// Traccia 03 · Lo scritto vale doppio
// La consegna è nel README, alla voce "03 · Lo scritto vale doppio".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?
  Di quali dati ha bisogno?
  Deve restituire qualcosa?
  Di che tipo?

  STEPS
  1 -prima scriviamo la funzione che faccia la media 
  2 -prediamo i valori dello scritto e dell'orale fuori dalla funzione 
  3 -mostriamo il consol log arrotondato ad una cifra decimale
*/

// # La funzione

function calcolaMediaPonderata(scritto, orale) {
  return (scritto + scritto + orale) / 3;
}


// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

let scritto = Number(prompt("Inserisci il voto dello scritto:"));
let orale = Number(prompt("Inserisci il voto dell'orale:"));

console.log(`Media: ${calcolaMediaPonderata(scritto, orale).toFixed(1)}`);