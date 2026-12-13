import { Pipe, PipeTransform } from '@angular/core';

// Supplier feeds send registered legal names ("Qatar Airways (Q.C.S.C.)", "British Airways p.l.c.").
// Show the trading name instead. Display only: filters and lookups keep using the raw value.
const LEGAL_SUFFIX =
  /\s*(\((?:[A-Z]\.?){2,}[A-Z.]*\)|\b(?:p\.?l\.?c|inc|ltd|llc|limited|corp(?:oration)?|co|s\.?a\.?o\.?c|q\.?c\.?s\.?c|b\.?s\.?c|s\.?a|a\.?g|gmbh|jsc|pjsc)\.?(?:\s*\(c\))?)\s*$/i;

@Pipe({
  standalone: false,
  name: 'airlineName',
})
export class AirlineNamePipe implements PipeTransform {
  transform(name: string | null | undefined): string {
    let text = String(name ?? '').trim();
    // strip repeatedly: "Gulf Air B.S.C. (c)" carries two parts
    for (let i = 0; i < 3; i++) {
      const next = text.replace(LEGAL_SUFFIX, '').replace(/[\s,]+$/, '').trim();
      if (next === text || !next) break;
      text = next;
    }
    return text;
  }
}
