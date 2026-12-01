// Traccia 06 · La durata del film
// La consegna è nel README, alla voce "06 · La durata del film".

/*
  LE QUATTRO DOMANDE (una risposta per ogni funzione)
  Come si chiama?
  Di quali dati ha bisogno?
  Deve restituire qualcosa?
  Di che tipo?

  STEPS
  1 -math floor da le ore intere 
  2 -minutiTotali da il resto della divisione 
  3 -poi andiamo a fare un controllo su singolare e sul plurale 
*/

// # La funzione
function formattaDurata(minutiTotali) {
  if (!Number.isInteger(minutiTotali) || minutiTotali < 0) {
    return "durata non valida";
  }
  const ore = Math.floor(minutiTotali / 60);
  const minuti = minutiTotali % 60;

  const testoOre = ore === 1 ? "1 ora" : `${ore} ore`;
  const testoMinuti = minuti === 1 ? "1 minuto" : `${minuti} minuti`;

  if (ore === 0) return testoMinuti;
  if (minuti === 0) return testoOre;
  return `${testoOre} e ${testoMinuti}`;
}
const durataFilm = Number(prompt(`qunati minuti dura il film`));
console.log(formattaDurata(durataFilm));
// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

