import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ItemService, Item } from '../item.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmationDialogComponent } from '../confirmation-dialog/confirmation-dialog.component'; 
import { Router } from '@angular/router';

@Component({
  selector: 'app-item',
  templateUrl: './item.component.html',
  styleUrls: ['./item.component.css']
})
export class ItemComponent implements OnInit {
  itemForm: FormGroup;
  dataSource = new MatTableDataSource<Item>();
  displayedColumns = ['date', 'itemType', 'id', 'quantity', 'price', 'supplier', 'label'];
  selectedItem: Item | null = null;

  constructor(
    private fb: FormBuilder,
    private itemService: ItemService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private router: Router
  ) {
    this.itemForm = this.fb.group({
      id: [null],
      itemType: ['', Validators.required],
      date: [new Date().toISOString().substring(0, 10), Validators.required],
      companyBrand: ['', Validators.required],
      quantity: [0, [Validators.required, Validators.min(1)]],
      price: [0, [Validators.required, Validators.min(0)]],
      supplier: ['', Validators.required],
      label: ['']
    });
  }

  ngOnInit(): void {
    this.loadItems();
  }

  loadItems(): void {
    this.itemService.getItems().subscribe({
      next: (items) => {
        this.dataSource.data = items;
      },
      error: (err) => {
        this.snackBar.open('Failed to load items', 'Close', { duration: 2000 });
      }
    });
  }

  onAdd(): void {
    if (this.itemForm.valid) {
      const newItem = { ...this.itemForm.value };
      delete newItem.id;
      this.itemService.addItem(newItem).subscribe({
        next: () => {
          this.snackBar.open('Item added successfully', 'Close', { duration: 2000 });
          this.itemForm.reset({ date: new Date().toISOString().substring(0, 10) });
          this.loadItems();
        },
        error: (err) => {
          this.snackBar.open('Failed to add item', 'Close', { duration: 2000 });
        }
      });
    }
  }

  onUpdate(): void {
    if (this.itemForm.valid && this.itemForm.value.id != null) {
      const dialogRef = this.dialog.open(ConfirmationDialogComponent, { width: '300px' });

      dialogRef.afterClosed().subscribe(result => {
        if (result) {
          this.itemService.updateItem(this.itemForm.value).subscribe({
            next: () => {
              this.snackBar.open('Item updated successfully', 'Close', { duration: 2000 });
              this.itemForm.reset({ date: new Date().toISOString().substring(0, 10) });
              this.loadItems();
            },
            error: (err) => {
              this.snackBar.open('Failed to update item', 'Close', { duration: 2000 });
            }
          });
        }
      });
    }
  }

  onDelete(): void {
    const id = this.itemForm.get('id')?.value;
    if (id) {
      const dialogRef = this.dialog.open(ConfirmationDialogComponent, { width: '300px' });

      dialogRef.afterClosed().subscribe(result => {
        if (result) {
          this.itemService.deleteItem(id).subscribe({
            next: () => {
              this.snackBar.open('Item deleted successfully', 'Close', { duration: 2000 });
              this.itemForm.reset({ date: new Date().toISOString().substring(0, 10) });
              this.loadItems();
            },
            error: (err) => {
              this.snackBar.open('Failed to delete item', 'Close', { duration: 2000 });
            }
          });
        }
      });
    }
  }

  onClear(): void {
    this.itemForm.reset({ date: new Date().toISOString().substring(0, 10) });
    this.selectedItem = null;
  }

  onRowSelect(row: Item): void {
    this.selectedItem = row;
    this.itemForm.patchValue(row); 
  }

  onLogout() {
    localStorage.removeItem('auth');
    this.router.navigate(['/login']);
  }

  get totalQuantity(): number {
    return (this.itemForm.get('quantity')?.value)*(this.itemForm.get('price')?.value) || 0;
  }
}