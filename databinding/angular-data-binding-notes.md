# Data Binding in Angular

## 1. What is Data Binding?

Data Binding in Angular is a mechanism that establishes communication between the TypeScript component (`.ts`) and the HTML template (`.html`), allowing data to flow from component to view and vice versa.

**In simple words:** Data Binding is a bridge that connects the TypeScript file with the HTML file.

## 2. Types of Data Binding

Angular has four main types of data binding:

1. Interpolation
2. Property Binding
3. Event Binding
4. Two-Way Data Binding

### Quick Overview

| Type | Syntax | Data flow |
|---|---|---|
| Interpolation | `{{ expression }}` | Component → View |
| Property Binding | `[property]="expression"` | Component → View |
| Event Binding | `(event)="statement"` | View → Component |
| Two-Way Data Binding | `[(ngModel)]="property"` | Component ↔ View |

---

## 3. Interpolation

**Definition:** Interpolation is a one-way data-binding technique used to display component data in the HTML template. It uses double curly braces `{{ }}`.

**Data flow:** TypeScript → HTML

**app.component.ts**

```typescript
export class AppComponent {
  name = 'Huzaifa';
  age = 24;
}
```

**app.component.html**

```html
<h1>My name is {{ name }}</h1>
<p>My age is {{ age }}</p>
```

**Output:**

```text
My name is Huzaifa
My age is 24
```

**Key points:**
- Uses double curly braces: `{{ }}`.
- Displays component values in the template.
- Data flows from the component to the view.
- Expressions can be used inside the braces.

---

## 4. Property Binding

**Definition:** Property Binding is a one-way data-binding technique that sets an HTML element's DOM property using a value from the component.

**Data flow:** TypeScript → HTML

**Syntax:**

```html
[property]="expression"
```

**app.component.ts**

```typescript
export class AppComponent {
  imageUrl = 'assets/profile.png';
  isDisabled = true;
}
```

**app.component.html**

```html
<img [src]="imageUrl" alt="Profile" />

<button [disabled]="isDisabled">
  Submit
</button>
```

**Explanation:**
- `[src]` sets the image element's `src` property.
- `[disabled]` sets the button's `disabled` property.
- When the bound component value changes, Angular updates the corresponding DOM property.

**More examples:**

```html
<input [value]="username" />

<button [disabled]="isDisabled">Submit</button>

<div [hidden]="isHidden">
  Hello Angular!
</div>
```

**Key points:**
- Uses square brackets: `[ ]`.
- Binds a component expression to a DOM property.
- Data flows from the component to the view.
- Use property binding when you need to set an element property dynamically.

---

## 5. Event Binding

**Definition:** Event Binding is a one-way data-binding technique used to listen for events in the HTML template and execute a method or statement in the component.

**Data flow:** HTML → TypeScript

**Syntax:**

```html
(event)="componentMethod()"
```

**app.component.ts**

```typescript
export class AppComponent {
  message = '';

  showMessage() {
    this.message = 'Hello Angular!';
  }
}
```

**app.component.html**

```html
<button (click)="showMessage()">
  Click Me
</button>

<p>{{ message }}</p>
```

**Explanation:**
- `(click)` listens for a button click.
- `showMessage()` runs when the button is clicked.
- The method updates the `message` property.
- Interpolation displays the updated message.

**More examples:**

```html
<button (click)="saveData()">Save</button>

<input (input)="onInputChange($event)" />

<form (submit)="submitForm($event)">
  <button type="submit">Submit</button>
</form>
```

**Key points:**
- Uses parentheses: `( )`.
- Listens for DOM events such as `click`, `input`, and `submit`.
- Calls component methods or executes template statements.
- Allows user actions to communicate with the component.

---

## 6. Two-Way Data Binding

**Definition:** Two-Way Data Binding allows data to flow between the component and the HTML template in both directions. When the component value changes, the view updates; when the user changes the input, the component value updates too.

**Data flow:** TypeScript ↔ HTML

**Syntax:**

```html
[(ngModel)]="propertyName"
```

This syntax is sometimes called **banana in a box**.

**app.component.ts**

```typescript
export class AppComponent {
  username = '';
}
```

**app.component.html**

```html
<input
  type="text"
  [(ngModel)]="username"
  placeholder="Enter your name"
/>

<h2>Hello, {{ username }}</h2>
```

**Explanation:**
- `[(ngModel)]` connects the input field to `username`.
- When the user types, `username` updates.
- When `username` changes in the component, the input value updates.
- The heading also displays the current value through interpolation.

### Import FormsModule

To use `ngModel`, import `FormsModule` from `@angular/forms`.

**For a standalone component:**

```typescript
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.component.html'
})
export class AppComponent {
  username = '';
}
```

**For an NgModule-based application:**

Import `FormsModule` in the relevant module:

```typescript
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';

@NgModule({
  imports: [FormsModule]
})
export class AppModule {}
```

**Key points:**
- Uses the combined syntax `[( )]`.
- Commonly used with form controls such as input and select.
- Keeps the view and component property synchronized.
- `ngModel` requires `FormsModule`.

---

## 7. One-Way vs Two-Way Data Binding

### One-Way Data Binding

Data moves in one direction only.

- Component → View: Interpolation and Property Binding.
- View → Component: Event Binding.

### Two-Way Data Binding

Data moves in both directions.

- Component ↔ View: Two-Way Data Binding (`[(ngModel)]`).

| Feature | One-Way Binding | Two-Way Binding |
|---|---|---|
| Data direction | One direction | Both directions |
| Common syntax | `{{ }}`, `[ ]`, `( )` | `[(ngModel)]` |
| Typical use | Display data and handle events | Synchronize form input and component data |

---

## 8. Interview Questions

**Q1. What is Data Binding in Angular?**

Data Binding in Angular is a mechanism that establishes communication between the TypeScript component and the HTML template, allowing data to flow from component to view and vice versa.

**Q2. How many main types of Data Binding are there in Angular?**

There are four main types: Interpolation, Property Binding, Event Binding, and Two-Way Data Binding.

**Q3. What is the difference between Interpolation and Property Binding?**

Interpolation displays a value as text in the template using `{{ }}`. Property Binding sets a DOM element property using `[property]`.

**Q4. What is Event Binding?**

Event Binding listens for an event in the template and calls a component method or executes a statement, using syntax such as `(click)`.

**Q5. What is Two-Way Data Binding?**

Two-Way Data Binding synchronizes data between the component and the view. Angular commonly uses `[(ngModel)]` for this.

**Q6. Which module is required for `ngModel`?**

`FormsModule` from `@angular/forms`.

---

## 9. Quick Revision

| Binding type | Syntax | Remember |
|---|---|---|
| Interpolation | `{{ }}` | Display component data |
| Property Binding | `[ ]` | Set element properties |
| Event Binding | `( )` | Listen to user events |
| Two-Way Binding | `[( )]` | Synchronize component and view |

**Easy way to remember:**

- `{{ }}` — Show data.
- `[ ]` — Set a property.
- `( )` — Handle an event.
- `[( )]` — Keep data synchronized.
