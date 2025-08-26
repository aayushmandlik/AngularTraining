Nested forms and form arrays

Nested forms and form arrays are powerful features in Angular Reactive Forms that allow you to manage complex data structures within a single form.

Nested Forms (FormGroup within FormGroup): Used when you have a hierarchical data structure. For example, a user profile with an embedded address object.
Form Arrays (FormArray): Used when you need to handle a dynamic list of items. For example, a list of phone numbers, ingredients in a recipe,

---

App details :

	-	main.ts: Ensure ReactiveFormsModule is provided at the application level.
	-	app.component.ts: The main standalone component that will host our complex form example.
	-	complex-user-form/complex-user-form.component.ts: The standalone component that defines and manages the nested form and form array.

App Creation

		ng new ang16-17b-nestedforms-formarrays-app --standalone

** Run the application. Enter the form data. Click on Submit Button. 
You will see the submitted form data.