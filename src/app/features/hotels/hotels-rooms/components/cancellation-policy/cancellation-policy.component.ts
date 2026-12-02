import { Component, Inject, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { HotelRoomsService } from 'rp-hotels-ui';

@Component({
  standalone: false,
  selector: 'app-cancellation-policy',
  templateUrl: './cancellation-policy.component.html',
  styleUrls: ['./cancellation-policy.component.scss']
})
export class CancellationPolicyComponent {
  private hotelRoomsService = inject(HotelRoomsService);

  constructor(
    public dialogRef: MatDialogRef<CancellationPolicyComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any[] | { fromApi: true }
  ) {}

  /** Rooms page opens the popup with { fromApi: true }: rules then come from the cancel policy API */
  get fromApi(): boolean {
    return !Array.isArray(this.data);
  }

  get loading(): boolean {
    return this.fromApi && this.hotelRoomsService.cancelLoader;
  }

  get rules(): any[] {
    if (Array.isArray(this.data)) return this.data;
    return this.hotelRoomsService.cancelPolicy || [];
  }

  close(): void {
    this.dialogRef.close();
  }

  isFreeCancellation(rule: any): boolean {
    if (!rule) return true;
    const price = rule.Price ?? rule.price;
    const cost = rule.Cost ?? rule.cost;
    if ((price !== undefined && price !== null && +price > 0) || (cost !== undefined && cost !== null && +cost > 0) || rule.IsCancelRestricted) {
      return false;
    }
    return true;
  }
}
