import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencyConverter',
  standalone: true,
})
export class CurrencyConverterPipe implements PipeTransform {
  transform(value: number, currency: string): string {
    if (currency === 'RUPEE') {
      const converted = value * 82.0;
      return `₹${converted.toFixed(2)}`;
    }
    return `$${value.toFixed(2)}`;
  }
}
