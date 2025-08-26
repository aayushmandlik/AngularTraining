import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PurchaseService, Purchase } from '../purchase.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmationDialogComponent } from '../confirmation-dialog/confirmation-dialog.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-purchase',
  templateUrl: './purchase.component.html',
  styleUrls: ['./purchase.component.css']
})
export class PurchaseComponent implements OnInit {
  purchaseForm: FormGroup;
  dataSource = new MatTableDataSource<Purchase>();
  displayedColumns: string[] = [
    'customerName',
    'customerId',
    'billNo',
    'productName',
    'price',
    'quantity',
    'invoiceNo',
    'taxPercentage',
    'discountPercentage',
    'total'
  ];
  selectedRow: Purchase | null = null;

  constructor(
    private fb: FormBuilder,
    private purchaseService: PurchaseService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private router: Router
  ) {
    this.purchaseForm = this.fb.group({
      id: [null],
      customerName: ['', Validators.required],
      customerId: ['', [Validators.required, Validators.min(1)]],
      billNo: ['', Validators.required],
      productName: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(0)]],
      quantity: ['', [Validators.required, Validators.min(1)]],
      invoiceNo: [{ value: '', disabled: true }],
      taxPercentage: ['', [Validators.required, Validators.min(0), Validators.max(100)]],
      discountPercentage: ['', [Validators.required, Validators.min(0), Validators.max(100)]]
    });
  }

  ngOnInit(): void {
    this.loadPurchases();
  }

  loadPurchases(): void {
    this.purchaseService.getPurchases().subscribe(data => {
      this.dataSource.data = data;
    });
  }

  generateInvoiceNo(): string {
    const random = Math.floor(1000 + Math.random() * 9000);
    return `INV${random}`;
  }

  onSelectRow(row: Purchase): void {
    this.selectedRow = row;
    this.purchaseForm.patchValue(row);
    this.purchaseForm.get('invoiceNo')?.disable(); 
  }

  onAdd(): void {
  if (this.purchaseForm.valid) {
    const formValue = this.purchaseForm.getRawValue();

    const purchase: Purchase = {
      customerName: formValue.customerName,
      customerId: formValue.customerId,
      billNo: formValue.billNo,
      productName: formValue.productName,
      price: formValue.price,
      quantity: formValue.quantity,
      invoiceNo: this.generateInvoiceNo(),
      taxPercentage: formValue.taxPercentage,
      discountPercentage: formValue.discountPercentage
    };

    this.purchaseService.addPurchase(purchase).subscribe(() => {
      this.loadPurchases();
      this.snackBar.open('Purchase added successfully', 'Close', { duration: 2000 });
      this.purchaseForm.reset();
      this.purchaseForm.get('invoiceNo')?.disable();
      this.selectedRow = null;
    });
  }
}


  onUpdate(): void {
    if (this.purchaseForm.valid && this.purchaseForm.get('id')?.value) {
      const dialogRef = this.dialog.open(ConfirmationDialogComponent, { width: '300px' });

      dialogRef.afterClosed().subscribe(result => {
        if (result) {
          const purchase: Purchase = {
            ...this.purchaseForm.getRawValue()
          };

          this.purchaseService.updatePurchase(purchase).subscribe(() => {
            this.loadPurchases();
            this.snackBar.open('Purchase updated successfully', 'Close', { duration: 2000 });
            this.purchaseForm.reset();
            this.purchaseForm.get('invoiceNo')?.disable();
            this.selectedRow = null;
          });
        }
      });
    }
  }

  onDelete(): void {
    const id = this.purchaseForm.get('id')?.value;
    if (id) {
      const dialogRef = this.dialog.open(ConfirmationDialogComponent, { width: '300px' });

      dialogRef.afterClosed().subscribe(result => {
        if (result) {
          this.purchaseService.deletePurchase(id).subscribe(() => {
            this.loadPurchases();
            this.snackBar.open('Purchase deleted successfully', 'Close', { duration: 2000 });
            this.purchaseForm.reset();
            this.purchaseForm.get('invoiceNo')?.disable();
            this.selectedRow = null;
          });
        }
      });
    }
  }

  onReset(): void {
    this.purchaseForm.reset();
    this.purchaseForm.get('invoiceNo')?.disable();
    this.selectedRow = null;
  }

  getRowTotal(row: Purchase): number {
    const baseAmount = row.price * row.quantity;
    const taxAmount = baseAmount * (row.taxPercentage / 100);
    const discountAmount = baseAmount * (row.discountPercentage / 100);
    return baseAmount + taxAmount - discountAmount;
  }

  onLogout() {
    localStorage.removeItem('auth');
    this.router.navigate(['/login']);
  }
}
