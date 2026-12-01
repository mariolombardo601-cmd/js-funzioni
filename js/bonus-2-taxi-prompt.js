// Bonus 2 · Il programma del taxi
// La consegna è nel README, alla voce "Bonus 2 · Il programma del taxi".

/*
  STEPS
  1 -parttendo dal es 10 scrivo quindi 3 funzioni che fanno  se e notte se l'orario e tra 0 e 23 e una che aggiunge 5 euro
  2 -con i prompt chiedo i valori
  3 -inserisco i controlli per vedere se i valori inseriti sono esatti
  4 -in fine i messaggi di output
*/

// # Fase di preparazione: qui vanno anche le funzioni

function verificaOraNotturna(ora) {
  return ora >= 0 && ora <= 5;
}

function verificaOraValida(ora) {
  return Number.isInteger(ora) && ora >= 0 && ora <= 23;
}

function calcolaTotaleCorsa(prezzoBase, oraPartenza, oraArrivo) {
  if (verificaOraNotturna(oraPartenza) || verificaOraNotturna(oraArrivo)) {
    return prezzoBase + 5;
  }
  return prezzoBase;
}


const prezzo = Number(prompt("Prezzo base della corsa (€, senza centesimi)?"));
const oraPartenza = Number(prompt("Ora di partenza (0-23)?"));
const oraArrivo = Number(prompt("Ora di arrivo (0-23)?"));


if (!Number.isInteger(prezzo) || prezzo <= 0) {
  alert("Prezzo non valido");
} else if (!verificaOraValida(oraPartenza) || !verificaOraValida(oraArrivo)) {
  alert("Orario non valido: scrivi un'ora da 0 a 23");
} else {
  alert(`Totale corsa: ${calcolaTotaleCorsa(prezzo, oraPartenza, oraArrivo)} €`);
}


