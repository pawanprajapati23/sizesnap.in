import { getAuth } from "firebase/auth";
import { getFirebaseApp } from "@/lib/firebase-app";

let _authInstance: ReturnType<typeof getAuth> | null = null;

export const auth = new Proxy({} as ReturnType<typeof getAuth>, {
  get(_, prop) {
    if (!_authInstance) {
      _authInstance = getAuth(getFirebaseApp());
    }
    const val = (_authInstance as unknown as Record<string | symbol, unknown>)[prop];
    return typeof val === "function" ? val.bind(_authInstance) : val;
  },
});
