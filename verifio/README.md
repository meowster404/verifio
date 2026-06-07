# Verifio

Verifio is a TypeScript validation library for Indian and global form inputs, with a React wrapper for hooks and ready-to-use input components.

## Packages

- `verifio`: framework-agnostic validation functions
- `@verifio/react`: React hooks and input components built on top of `verifio`

## Features

- Validation helpers for PAN, GST, Aadhaar, email, student email, phone, PIN code, IFSC, URL, and password
- React hooks for easy form integration
- Pre-built React input components
- TypeScript-first API
- Tree-shakeable package design

## Installation

```bash
npm install verifio @verifio/react
```

## Core Usage

```ts
import { validatePAN } from 'verifio';

const result = validatePAN('ABCDE1234F');

if (result.valid) {
  console.log('PAN is valid');
} else {
  console.log(result.errors[0]);
}
```

## React Usage

```tsx
import { usePANValidation, PANInput } from '@verifio/react';

export function App() {
  const pan = usePANValidation();

  return (
    <form>
      <PANInput {...pan} />
      {pan.error && <p>{pan.error}</p>}
    </form>
  );
}
```

## Repository Structure

```text
packages/
  core/   validation functions and shared types
  react/  React hooks and form components
```

## Development

```bash
npm install
npm run build
npm test
```

## Notes

- The core package is framework-agnostic and can be used without React.
- The React package depends on the core validators and adds form-state helpers.

## License

MIT
