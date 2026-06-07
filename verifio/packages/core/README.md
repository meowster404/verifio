# @meowster404/verifio

TypeScript validation utilities for Indian form inputs and general validation use cases.

## Install

```bash
npm install @meowster404/verifio
```

## Features

- PAN validation
- GST validation
- Aadhaar validation
- Email validation
- Student email validation
- Phone validation
- PIN code validation
- IFSC validation
- URL validation
- Password validation

## Usage

```ts
import { validatePAN, validateEmail } from '@meowster404/verifio';

console.log(validatePAN('ABCDE1234F'));
console.log(validateEmail('test@example.com'));
```

## API

Each validator returns:

```ts
{
  valid: boolean;
  errors: string[];
  meta?: Record<string, unknown>;
}
```

## License

MIT
