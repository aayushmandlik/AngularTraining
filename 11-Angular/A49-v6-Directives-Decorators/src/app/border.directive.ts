// src/app/border.directive.ts
import { Directive, ElementRef, OnInit } from '@angular/core';

@Directive({
  selector: '[appBorder]',
  standalone: true
})
export class BorderDirective implements OnInit {
  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    this.el.nativeElement.style.border = '1px solid #888';
    this.el.nativeElement.style.padding = '15px';
    this.el.nativeElement.style.marginBottom = '15px';
  }
}
