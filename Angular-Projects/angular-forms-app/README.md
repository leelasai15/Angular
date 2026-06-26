# Angular Forms App

A comprehensive Angular application demonstrating a form with all HTML input types. This project uses Angular's Reactive Forms approach with minimal UI styling.

## Project Features

- **Comprehensive Form Component**: Includes all HTML5 input types:
  - Text, Email, Password, Number, Range, Date, Time
  - Month, Week, DateTime-Local, Color, Search, URL, Telephone
  - Checkbox, Radio buttons, Select dropdown, Textarea, File input
- **Reactive Forms**: Uses Angular's `ReactiveFormsModule` for form management
- **Form Validation**: Includes examples of various validation rules:
  - Required fields
  - Email format validation
  - URL pattern validation
  - Minimum length validation
  - Custom pattern validation for phone numbers
- **Minimal UI Design**: Clean and simple styling with:
  - Responsive layout
  - Form status display
  - Error messages
  - Submit and Reset buttons

## Project Structure

```
angular-forms-app/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   └── input-types-form/
│   │   │       ├── input-types-form.ts
│   │   │       ├── input-types-form.html
│   │   │       └── input-types-form.css
│   │   ├── app.ts
│   │   └── app.html
│   ├── main.ts
│   ├── index.html
│   └── styles.css
├── angular.json
├── package.json
└── README.md
```

## Development Server

To start the local development server with automatic browser opening, run:

```bash
ng serve --open
```

The application will be available at `http://localhost:4200/`. The app automatically reloads when you modify the source files.

## Building for Production

To build the project for production:

```bash
ng build
```

The build artifacts will be stored in the `dist/angular-forms-app/` directory.

## Running Tests

To run unit tests:

```bash
ng test
```

## Form Component Details

The `InputTypesForm` component (`input-types-form.ts`) demonstrates:

- **FormBuilder**: Creating a form group with multiple input controls
- **FormControl**: Individual control for each input type
- **Validators**: Applying built-in and custom validators
- **Two-way Binding**: Using `formControlName` for reactive binding
- **Error Messages**: Displaying validation errors conditionally
- **Form State**: Showing form validity and touched status

### Key Methods:

- `onSubmit()`: Logs the form value to console if valid
- `resetForm()`: Resets the form to initial values

## Additional Resources

- [Angular Documentation](https://angular.dev)
- [Angular Reactive Forms Guide](https://angular.dev/guide/forms/reactive-forms)
- [Angular CLI Reference](https://angular.dev/tools/cli)
