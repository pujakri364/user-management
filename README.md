# UserManagement

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.1.4.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## Running json server
```bash
 json-server --watch user.json --port 3000
 ```
 ### Breifly described architecture

 User Management Application consists of 4 components:AppComponent,Login,User-management-dashboard,User-form.
 User will redirect to login page for basic authentication.After successfully authenticated user will redirect to user-management-dashboard page where all user data will be displayed in table format.In that table user can edit or delete any particular user.
 Above that table there is Add User button ,which will help user to add a new user.
 For responsive design , Angular PrimeNg components is used.
 For state management ,Ngrx is used and all the api's are available in user.service.ts file.
 Json server is used for crud operations and all data will be added,updated or removed from user.json file.
 Test cases are written in spec.ts file for every component.