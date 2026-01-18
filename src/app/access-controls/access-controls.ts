import { Component, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-access-controls',
  templateUrl: './access-controls.html',
  styleUrl: './access-controls.css',
  standalone: true,
})
export class AccessControlsComponent implements AfterViewInit, OnDestroy {
  private _movedAside: HTMLElement | null = null;

  constructor(private elRef: ElementRef) { }

  ngAfterViewInit(): void {
    // move the rendered aside.left-sidebar to document.body so it is not clipped
    const aside = this.elRef.nativeElement.querySelector('.left-sidebar') as HTMLElement | null;
    if (aside && aside.parentElement !== document.body) {
      this._movedAside = aside;
      document.body.appendChild(aside);
    }
  }

  ngOnDestroy(): void {
    // restore aside to component host (optional cleanup)
    if (this._movedAside) {
      this.elRef.nativeElement.appendChild(this._movedAside);
      this._movedAside = null;
    }
  }
}
