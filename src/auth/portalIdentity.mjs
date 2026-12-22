export const webmasterEmail = "deep.biswas@indiraicem.ac.in";
const memberEmails = new Set([
  "atharv.bhosale@indiraicem.ac.in",
  "lakshadip.ingole@indiraicem.ac.in",
  "aaditya.topare@indiraicem.ac.in",
  "yashraj.gadilkar@indiraicem.ac.in",
  "samruddhi.morde@indiraicem.ac.in",
  "chinmay.gaidhane@indiraicem.ac.in",
  "tanuja.kale@indiraicem.ac.in",
  "khushi.umathe@indiraicem.ac.in",
  "shruti.kenjale@indiraicem.ac.in",
  "shridharkumbhar534@gmail.com",
  "parth.sawant@indiraicem.ac.in",
  "akshay.chaudhari@indiraicem.ac.in",
  "kajal.khandge@indiraicem.ac.in",
  "siddhi.kharwade@indiraicem.ac.in",
  "manjusha.tatiya@indiraicem.ac.in",
  "sachin.babar@indiraicem.ac.in",
  webmasterEmail,
]);

export function normalizeEmail(email) {
  return typeof email === "string" ? email.trim().toLowerCase() : "";
}

export function isMemberEmail(email) {
  return memberEmails.has(normalizeEmail(email));
}

export function isCollegeEmail(email) {
  return /^[^@\s]+@(?:[a-z0-9-]+\.)*(?:indiraicem|icem)\.ac\.in$/.test(normalizeEmail(email));
}
