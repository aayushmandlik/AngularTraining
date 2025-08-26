This App will demonstrate:

Custom Synchronous Validators:

	forbiddenNameValidator: Checks if a username contains specific forbidden words.
	passwordMatchValidator: A "cross-field" validator applied to a FormGroup to ensure password and confirm password fields match.
	
Asynchronous Validator:

	uniqueUsernameValidator: Simulates an API call to check if a username is already taken. It uses debounceTime and switchMap for efficiency.
	
	--
	
	App creation :
			ng new ang16-17-c-custom-asynchronous-validators-app --standalone

---

** Refer to  customcustom-validation-form.component.ts file

 // --- Custom Synchronous Validators ---
                export function forbiddenNameValidator(...) 
                export function passwordMatchValidator(...) 

** Refer to // --- Async Validator --  AsyncValidatorFn {...} .

---- 
Testing the app :

In summary, to test the valid username and password combinations:

Valid Username: Should be at least 3 characters long, not contain "admin" or "root", and not be "admin", "user123", or "testuser".
Example: "myuser", "john.doe"

Valid Password: Should be at least 6 characters long, and match the "Confirm Password" field.
Example: "securepwd123" (typed in both password fields)

----

The asynchronous validation happens specifically on the username form control, using the uniqueUsernameValidator.

uniqueUsernameValidator Function (export function uniqueUsernameValidator):
This function returns an AsyncValidatorFn. When a user types in the username input:

It receives the control (the username FormControl).
It uses of(control.value).pipe(...) to create an observable stream from the username value.
debounceTime(500): This is crucial for performance. It tells Angular to wait for 500 milliseconds of inactivity in the input field before proceeding. If the user types another character within that 500ms, the timer resets. This prevents an API call on every keystroke.

*** Also see the browser console.