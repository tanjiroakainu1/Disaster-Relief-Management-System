import type { User, UserRole } from '../types';
import { roleAccounts } from './roleAccounts';
import { addBeneficiary, getBeneficiaries, updateBeneficiary } from './dataStore';

export interface StoredUser extends User {
  password: string;
}

const REGISTERED_KEY = 'drms_registered_users';

function buildDefaultUsers(): StoredUser[] {
  return roleAccounts.map((account, index) => ({
    id: String(index + 1),
    name: account.name,
    email: account.email,
    password: account.password,
    role: account.role,
    phone: account.phone,
    address: account.address,
  }));
}

function loadRegisteredUsers(): StoredUser[] {
  try {
    const raw = localStorage.getItem(REGISTERED_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveRegisteredUsers(users: StoredUser[]) {
  localStorage.setItem(REGISTERED_KEY, JSON.stringify(users));
}

export function getAllStoredUsers(): StoredUser[] {
  const defaults = buildDefaultUsers();
  const registered = loadRegisteredUsers();
  const merged = [...defaults];
  registered.forEach((user) => {
    const index = merged.findIndex((u) => u.email.toLowerCase() === user.email.toLowerCase());
    if (index >= 0) merged[index] = user;
    else merged.push(user);
  });
  return merged;
}

export function getPublicUsers(): User[] {
  return getAllStoredUsers().map(({ password: _, ...user }) => user);
}

export function findUserByEmail(email: string): StoredUser | undefined {
  return getAllStoredUsers().find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export function validateCredentials(email: string, password: string): StoredUser | null {
  const user = findUserByEmail(email);
  if (!user || user.password !== password) return null;
  return user;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  phone?: string;
  address?: string;
}

export function registerUser(input: RegisterInput): { success: boolean; error?: string; user?: User } {
  const email = input.email.trim().toLowerCase();
  if (!input.name.trim() || !email || !input.password) {
    return { success: false, error: 'All fields are required' };
  }
  if (input.password.length < 6) {
    return { success: false, error: 'Password must be at least 6 characters' };
  }
  if (findUserByEmail(email)) {
    return { success: false, error: 'Email already registered' };
  }
  const newUser: StoredUser = {
    id: `u-${Date.now()}`,
    name: input.name.trim(),
    email,
    password: input.password,
    role: input.role,
    phone: input.phone,
    address: input.address,
  };
  const registered = loadRegisteredUsers();
  registered.push(newUser);
  saveRegisteredUsers(registered);
  if (input.role === 'beneficiary') {
    const exists = getBeneficiaries().some((b) => b.email.toLowerCase() === email);
    if (!exists) {
      addBeneficiary({
        name: newUser.name,
        email,
        phone: input.phone ?? '',
        address: input.address ?? '',
        householdSize: 1,
        eligibility: 'pending',
      });
    }
  }
  const { password: _, ...publicUser } = newUser;
  return { success: true, user: publicUser };
}

export function toPublicUser(user: StoredUser): User {
  const { password: _, ...publicUser } = user;
  return publicUser;
}

export function addUserByAdmin(data: { name: string; email: string; role: UserRole }) {
  const user: StoredUser = {
    id: `u-${Date.now()}`,
    name: data.name,
    email: data.email.toLowerCase(),
    password: 'password123',
    role: data.role,
  };
  const registered = loadRegisteredUsers();
  registered.push(user);
  saveRegisteredUsers(registered);
}

export function updateUserByAdmin(id: string, data: Partial<{ name: string; email: string; role: UserRole }>) {
  const all = getAllStoredUsers();
  const user = all.find((u) => u.id === id);
  if (!user) return;
  if (data.name) user.name = data.name;
  if (data.email) user.email = data.email.toLowerCase();
  if (data.role) user.role = data.role;
  const registered = all.filter((u) => !roleAccounts.some((a) => a.email === u.email));
  const idx = registered.findIndex((u) => u.id === id);
  if (idx >= 0) registered[idx] = user;
  else registered.push(user);
  saveRegisteredUsers(registered);
}

export function deleteUserByAdmin(id: string): boolean {
  const user = getAllStoredUsers().find((u) => u.id === id);
  if (!user || roleAccounts.some((a) => a.email === user.email)) return false;
  const registered = loadRegisteredUsers().filter((u) => u.id !== id);
  saveRegisteredUsers(registered);
  return true;
}

export function updateUserProfile(email: string, data: Partial<{ name: string; phone: string; address: string }>) {
  const all = getAllStoredUsers();
  const user = all.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user) return null;
  if (data.name) user.name = data.name;
  if (data.phone) user.phone = data.phone;
  if (data.address) user.address = data.address;
  const registered = loadRegisteredUsers();
  const idx = registered.findIndex((u) => u.email.toLowerCase() === email.toLowerCase());
  if (idx >= 0) registered[idx] = user;
  else registered.push(user);
  saveRegisteredUsers(registered);
  const beneficiary = getBeneficiaries().find((b) => b.email.toLowerCase() === email.toLowerCase());
  if (beneficiary) {
    updateBeneficiary(beneficiary.id, {
      name: data.name ?? beneficiary.name,
      phone: data.phone ?? beneficiary.phone,
      address: data.address ?? beneficiary.address,
    });
  }
  const { password: _, ...publicUser } = user;
  return publicUser;
}
