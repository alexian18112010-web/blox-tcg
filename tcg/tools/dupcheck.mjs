export const STOP = new Set(["the","a","an","of","to","in","on","for","with","and","but","you","your","my","it","is","at","by","x","vs","s","re","up","or","be","from","into","part","beta","update","new","edition","official"]);
export const GEN = new Set(["sim","simulator","tycoon","tower","defense","defence","obby","obstacle","build","building","builder","survive","survival","rng","pet","pets","clicker","rp","roleplay","life","city","town","world","battlegrounds","battle","battles","arena","escape","horror","scary","zombie","zombies","car","cars","racing","race","drive","driving","fish","fishing","farm","farming","restaurant","school","family","baby","house","houses","mansion","plane","sword","swords","ninja","hero","heroes","superpower","power","powers","legends","legend","saga","adventure","adventures","quest","story","stories","night","day","days","100","99","3","2","4","5","3d","game","games","anime","online","live","idle","run","click","roll","steal","grow","op","td","rpg","mm2","dragon","dragons"]);
export function raw(name) {
  return String(name).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}
export function toks(name) {
  return raw(name).split(" ").filter((w) => w && !STOP.has(w));
}
export function core(name) {
  return toks(name).filter((w) => !GEN.has(w) && !/^\d+$/.test(w));
}
function containedWords(a, b) {
  const A = a.split(" "), B = b.split(" ");
  if (A.length > B.length) return containedWords(b, a);
  for (let i = 0; i + A.length <= B.length; i += 1) {
    if (A.every((w, j) => B[i + j] === w)) return true;
  }
  return false;
}
export function duplicateReason(n1, n2) {
  const r1 = raw(n1), r2 = raw(n2);
  if (r1 === r2) return "same-name";
  if (r1 && r2 && containedWords(r1, r2)) {
    const shortWords = (r1.split(" ").length <= r2.split(" ").length ? r1 : r2).split(" ");
    if (shortWords.length >= 2) return "name-contained";
    const longRaw = (r1.split(" ").length <= r2.split(" ").length ? r2 : r1).split(" ");
    if (shortWords[0] === longRaw[0]) return "name-contained";
  }
  const c1 = core(n1), c2 = core(n2);
  if (!c1.length || !c2.length) return "";
  const s2 = new Set(c2);
  const common = [...new Set(c1)].filter((w) => s2.has(w));
  if (!common.length) return "";
  const smaller = c1.length <= c2.length ? c1 : c2;
  const commonCount = common.filter((w) => smaller.includes(w)).length;
  if (commonCount >= 2 && commonCount / smaller.length >= 0.6) return "core-overlap:" + common.join(",");
  if (commonCount === 1 && smaller.length === 1 && smaller[0].length >= 4 && c1[0] === c2[0]) return "core-start:" + common[0];
  if (c1.length >= 2 && c2.length >= 2 && c1[0] + " " + c1[1] === c2[0] + " " + c2[1]) return "core-first-two";
  return "";
}
