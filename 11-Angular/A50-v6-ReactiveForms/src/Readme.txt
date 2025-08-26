Angular's ReactiveFormsModule provides these powerful tools for building robust
and scalable forms.

For standalone components, you need to import 'ReactiveFormsModule' directly 
into the imports array of your component (or provide it at the application level).

Usually in main.these
App Creation :
        ng new ang16-17-reactiveforms-app --standalone
    
    Import the ReactiveFormsModule in main.these
            import { ReactiveFormsModule } from '@angular/forms';

=========

1. FormControl
A FormControl is the most basic building block of Angular reactive forms. It represents a single input field in your form and tracks its value, validity status, and state (e.g., touched, dirty).

Use Case: Managing a single input field.

---

2. FormGroup
A FormGroup aggregates a collection of FormControl instances (or nested FormGroups) into a single, cohesive form. It tracks the value and validity status of the entire group.

Use Case: Building a form with multiple input fields (e.g., user profile, login form).

---

3. FormBuilder
FormBuilder is a service that provides a convenient and concise way to create FormControl, FormGroup, and FormArray instances. It's especially useful 
for larger and more complex forms, as it reduces boilerplate code.

 ** Create all the three in the app