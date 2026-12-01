// Traccia 09 · Quanto manca alla pensione
// La consegna è nel README, alla voce "09 · Quanto manca alla pensione".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?
  Di quali dati ha bisogno?
  Deve restituire qualcosa?
  Di che tipo?

  STEPS
  1 -prima funzione dove mettiamo se il lavoro e usurante o meno
  2 -secodna funzione dove facciamo un calcolo con l'eta di oggi l'anno corrente e il tipo di lavoro
  3 -se il valore non e valido non restituisce nulla 
*/

// # Le funzioni
function trovaEtaPensione(tipoLavoro) {
  if (tipoLavoro === "usurante") {
    return 62;
  }
  return 67;
}

function calcolaAnniAllaPensione(annoNascita, annoCorrente, tipoLavoro) {
  const etaOggi = annoCorrente - annoNascita;
  const etaPensione = trovaEtaPensione(tipoLavoro);
  const anniMancanti = etaPensione - etaOggi;

  if (anniMancanti < 0) {
    return 0;
  }
  return anniMancanti;
}

const annoNascita = Number(prompt("In che anno sei nato?"));
const annoCorrente = Number(prompt("Che anno è?"));
const tipoLavoro = prompt("Che lavoro fai? Scrivi ordinario o usurante");

console.log(calcolaAnniAllaPensione(annoNascita, annoCorrente, tipoLavoro));

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

