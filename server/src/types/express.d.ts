import type { User as AppUser } from '../models/user.model.js';

declare global {
  namespace Express {
    interface User extends AppUser {}
  }
}

export {};
