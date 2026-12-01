// Bonus 1 · Febbraio bisestile
// La consegna è nel README, alla voce "Bonus 1 · Febbraio bisestile".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?
  Di quali dati ha bisogno?
  Deve restituire qualcosa?
  Di che tipo?

  STEPS
  1 -creiamo un array con tuti i giorni del mese 
  2 -verifichiamo tramite due funzioni se il mese e bisestile e se rientri all'interno dei dati che vogliamo
  3 -mostriamo a schermo 
*/

// # Le funzioni
const giorniPerMese = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function verificaAnnoBisestile(anno) {
  return (anno % 4 === 0 && anno % 100 !== 0) || anno % 400 === 0;
}

function contaGiorniDelMese(mese, anno) {
  if (mese < 1 || mese > 12) {
    return 0;
  }
  if (mese === 2 && verificaAnnoBisestile(anno)) {
    return 29;
  }
  return giorniPerMese[mese - 1];
}
const mese = Number(prompt("Numero del mese (1-12)?"));
const anno = Number(prompt("Anno?"));

console.log(`Giorni: ${contaGiorniDelMese(mese, anno)}`);

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

