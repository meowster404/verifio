# @meowster404/verifio-react

React hooks and input components built on top of `@meowster404/verifio`.

## Install

```bash
npm install react react-dom @meowster404/verifio @meowster404/verifio-react
```

## Features

- Validation hooks for PAN, GST, Aadhaar, email, student email, phone, PIN code, URL, and IFSC
- Prebuilt input components
- TypeScript support
- Public npm package

## Usage

```tsx
import { usePANValidation, PANInput } from '@meowster404/verifio-react';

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

## Hooks

- `usePANValidation`
- `useGSTValidation`
- `useAadhaarValidation`
- `useEmailValidation`
- `useStudentEmailValidation`
- `usePhoneValidation`
- `usePincodeValidation`
- `useURLValidation`
- `useIFSCValidation`

## Components

- `BaseInput`
- `PANInput`
- `AadhaarInput`
- `EmailInput`
- `GSTInput`
- `IFSCInput`
- `PasswordInput`
- `PhoneInput`
- `PincodeInput`
- `StudentEmailInput`
- `URLInput`

## License

MIT
