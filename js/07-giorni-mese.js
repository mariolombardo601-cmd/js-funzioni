// Traccia 07 · I giorni del mese
// La consegna è nel README, alla voce "07 · I giorni del mese".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?
  Di quali dati ha bisogno?
  Deve restituire qualcosa?
  Di che tipo?

  STEPS
  1 -prima inseriamo i giorni di tutti i mesi ma dato che partono da ero facciamo un calcolo affinche 1 sia gennaio
  2 -doopp mettiiamo un controlo sul valore inserito da 1 a 12 
  3 -infine ritorniamo per il numero del mese il numero di giorni 
*/

// # La funzione
const giorniPerMese = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function contaGiorniDelMese(mese) {
  if (mese < 1 || mese > 12) {
    return 0;
  }
  return giorniPerMese[mese - 1];
}
const numeroMese = Number(prompt(`dimmmi il numero del mese e ti diro i giorni`));
console.log(contaGiorniDelMese(numeroMese));
// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

