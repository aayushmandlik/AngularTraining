import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-confirmation-dialog',
  template: `
    <h2 mat-dialog-title>Confirmation</h2>
    <mat-dialog-content>Are you sure you want to proceed?</mat-dialog-content>
    <mat-dialog-actions>
      <button mat-button (click)="onNo()">Cancel</button>
      <button mat-button (click)="onYes()" cdkFocusInitial>Yes</button>
    </mat-dialog-actions>
  `,
  styleUrls: ['./confirmation-dialog.component.css']
})
export class ConfirmationDialogComponent {
  constructor(public dialogRef: MatDialogRef<ConfirmationDialogComponent>) {}

  onNo(): void {
    this.dialogRef.close(false);
  }

  onYes(): void {
    this.dialogRef.close(true);
  }
}