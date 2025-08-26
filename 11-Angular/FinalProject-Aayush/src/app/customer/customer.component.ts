import { Component, OnInit } from '@angular/core';
import { Customer, CustomerService } from '../customer.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmationDialogComponent } from '../confirmation-dialog/confirmation-dialog.component'; // Assuming this exists
import { formatDate } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';


@Component({
  selector: 'app-customer',
  templateUrl: './customer.component.html',
  styleUrls: ['./customer.component.css']
})
export class CustomerComponent implements OnInit {
  customerForm: FormGroup;
  dataSource = new MatTableDataSource<Customer>();
  displayedColumns = ['customerId', 'date', 'firstName', 'lastName', 'phone', 'email'];
  selectedCustomer: Customer | null = null;
  searchField: keyof Customer = 'firstName';
  searchValue = '';

  constructor(
    private fb: FormBuilder,
    private customerService: CustomerService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private router: Router
  ) {
    const currentDate = formatDate(new Date(), 'yyyy-MM-dd', 'en-US'); // Current date in 'yyyy-MM-dd' format
    this.customerForm = this.fb.group({
      customerId: ['', [Validators.required]], // String type
      date: [currentDate, Validators.required], // Default to current date
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      phone: ['', Validators.required],
      email: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadCustomer();
  }

  loadCustomer() {
    this.customerService.getCustomer().subscribe(data => {
      this.dataSource.data = data;
    });
  }

  onAdd(): void {
    if (this.customerForm.valid) {
      const customer = this.customerForm.value; // No need to exclude id
      this.customerService.addCustomer(customer).subscribe(() => {
        this.loadCustomer();
              this.snackBar.open('Customer added successfully', 'Close', { duration: 2000 });

        this.customerForm.reset({
          customerId: '',
          date: formatDate(new Date(), 'yyyy-MM-dd', 'en-US'),
          firstName: '',
          lastName: '',
          phone: '',
          email: ''
        });
        this.selectedCustomer = null;
      });
    }
  }

  onUpdate(): void {
    if (this.customerForm.valid && this.selectedCustomer?.id) {
      const dialogRef = this.dialog.open(ConfirmationDialogComponent, { width: '300px' });

      dialogRef.afterClosed().subscribe(result => {
        if (result) {
          const customer: Customer = { ...this.customerForm.value, id: this.selectedCustomer!.id }; // Add id from selectedCustomer
          this.customerService.updateCustomer(customer).subscribe(() => {
            this.loadCustomer();
                        this.snackBar.open('Customer updated successfully', 'Close', { duration: 2000 });

            this.customerForm.reset({
              customerId: '',
              date: formatDate(new Date(), 'yyyy-MM-dd', 'en-US'),
              firstName: '',
              lastName: '',
              phone: '',
              email: ''
            });
            this.selectedCustomer = null;
          });
        }
      });
    }
  }

  onDelete(): void {
    if (this.selectedCustomer?.id) {
      const dialogRef = this.dialog.open(ConfirmationDialogComponent, { width: '300px' });

      dialogRef.afterClosed().subscribe(() => {
        const customerId = this.selectedCustomer?.id;
        if (customerId !== undefined) {
          this.customerService.deleteCustomer(customerId).subscribe(() => {
            this.loadCustomer();
                        this.snackBar.open('Customer deleted successfully', 'Close', { duration: 2000 });

            this.customerForm.reset({
              customerId: '',
              date: formatDate(new Date(), 'yyyy-MM-dd', 'en-US'),
              firstName: '',
              phone: '',
              email: '',
            });
            this.selectedCustomer = null;
          });
        }
      });
    }
  }

  onReset(): void {
    this.customerForm.reset({
      customerId: '',
      date: formatDate(new Date(), 'yyyy-MM-dd', 'en-US'),
      firstName: '',
      lastName: '',
      phone: '',
      email: ''
    });
    this.selectedCustomer = null;
  }

  onSelectRow(row: Customer) {
    this.selectedCustomer = row;
    this.customerForm.patchValue(row); // Populate form with selected row data
  }

  onSearch(): void {
    const value = this.searchValue.toLowerCase();
    this.dataSource.filterPredicate = (data: Customer, filter: string): boolean => {
      const fieldValue = data[this.searchField as keyof Customer];
      return fieldValue !== undefined && fieldValue !== null
        ? fieldValue.toString().toLowerCase().includes(filter)
        : false;
    };

    this.dataSource.filter = value;
  }

  onLogout() {
    localStorage.removeItem('auth');
    this.router.navigate(['/login']);
  }
}