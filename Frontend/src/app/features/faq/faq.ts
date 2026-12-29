import { Component } from '@angular/core';
import { FAQS } from '../../core/data/faqs.data';
@Component({
  selector: 'section[appFaq]',
  standalone: true,
  templateUrl: './faq.html',
  preserveWhitespaces: true,
})
export class FaqComponent {
  readonly faqs = FAQS;
}
