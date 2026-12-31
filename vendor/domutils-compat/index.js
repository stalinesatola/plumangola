// cheerio 1.2.0 e cheerio-select 2.1.0 ainda lêem isTag a partir de domutils.
// O domutils 4 deixou de o exportar; o pacote patched continua a ser o 4.1.2.
export * from "domutils-v4";
export { isTag } from "domhandler";
