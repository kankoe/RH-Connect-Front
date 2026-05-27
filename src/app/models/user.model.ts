export enum Role {
  ADMIN = 'ADMIN',
  RECRUTEUR = 'RECRUTEUR',
  CANDIDAT = 'CANDIDAT'
}

export interface User {
  id?: number;
  nom: String;
  email: string;
  role: Role;
  skills?: string;
}

export interface AuthResponse {
  token: string;
  id: number;
  email: string;
  roles: string[];
}
