import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-page-layout',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './page-layout.html',
  styleUrls: ['./page-layout.css'],
})
export class PageLayout {
  rows: Array<{
    caseCategory: string;
    caseSub: string;
    fieldName: string;
    accessType: string;
    maskPreview: string;
  }> = [];

  onSearch(
    roleEl: HTMLSelectElement,
    acTypeEl: HTMLInputElement,
    caseCategoryEl: HTMLSelectElement,
    caseSubEl: HTMLSelectElement
  ): void {
    const role = roleEl?.value || 'Read';
    const acType = acTypeEl?.value?.trim() || 'FieldName';
    const caseCats = Array.from(caseCategoryEl?.selectedOptions || []).map(o => o.value || o.text);
    const caseSubs = Array.from(caseSubEl?.selectedOptions || []).map(o => o.value || o.text);

    const row = {
      caseCategory: caseCats.length ? caseCats.join(', ') : '—',
      caseSub: caseSubs.length ? caseSubs.join(', ') : '—',
      fieldName: acType || 'FieldName',
      accessType: role || 'Read',
      maskPreview: this._generateMaskPreview(acType),
    };

    // Add row to table
    this.rows.push(row);
  }

  onClear(): void {
    this.rows = [];
  }

  onEdit(index: number): void {
    // simple placeholder behaviour: toggle mask preview for demo
    const r = this.rows[index];
    if (!r) return;
    r.maskPreview = r.maskPreview === '****' ? 'xxxxx' : '****';
    // trigger change (rows is reference type so template updates automatically)
    this.rows = [...this.rows];
  }

  onDelete(index: number): void {
    this.rows.splice(index, 1);
    this.rows = [...this.rows];
  }

  private _generateMaskPreview(acType: string): string {
    if (!acType) return '****';
    // simple deterministic preview based on string length
    const len = Math.max(4, Math.min(8, acType.length));
    return '*'.repeat(len);
  }
}
