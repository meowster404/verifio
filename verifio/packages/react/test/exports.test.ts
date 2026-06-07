import { describe, it, expect } from 'vitest';
import * as reactPackage from '../src';

describe('@verifio/react exports', () => {
  it('exposes the input components and validation hooks', () => {
    expect(reactPackage.BaseInput).toBeDefined();
    expect(reactPackage.PANInput).toBeDefined();
    expect(reactPackage.AadhaarInput).toBeDefined();
    expect(reactPackage.EmailInput).toBeDefined();
    expect(reactPackage.GSTInput).toBeDefined();
    expect(reactPackage.IFSCInput).toBeDefined();
    expect(reactPackage.PasswordInput).toBeDefined();
    expect(reactPackage.PhoneInput).toBeDefined();
    expect(reactPackage.PincodeInput).toBeDefined();
    expect(reactPackage.StudentEmailInput).toBeDefined();
    expect(reactPackage.URLInput).toBeDefined();
    expect(reactPackage.useVerifio).toBeDefined();
  });
});
