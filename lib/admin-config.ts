// lib/admin-config.ts
export interface AdminUser {
  id: string;
  email: string;
  username: string;
  role: 'super_admin' | 'admin';
  created_at: string;
}

export const ADMIN_USERS: AdminUser[] = [
  {
    id: 'admin_1',
    email: 'admin@easyfunnel.com',
    username: 'admin',
    role: 'super_admin',
    created_at: new Date().toISOString()
  }
];

export function isAdminUser(email: string): AdminUser | null {
  return ADMIN_USERS.find(admin => admin.email === email) || null;
}

export function isAdminUsername(username: string): boolean {
  return ADMIN_USERS.some(admin => admin.username === username);
}