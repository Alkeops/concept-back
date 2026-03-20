import { Observable } from 'rxjs';

export interface Auth {
  user: string;
  access_token: string;
  token_type: string;
  expires_in: number;
  refresh_token: string;
  first_login: boolean;
  authenticated: boolean;
  application_user_id: number;
  roles: string[];
  userToken: string;
}

export type HostPayload = {
  getBaseUrl: string;
  getCountryCode: string;
  getStaticToken: string;
  getAuthData(): Observable<Auth>;
};

export interface DataUser {
  id: number;
  name: string;
  email: string;
  profile_pic?: string | null;
  country_code: string;
  permissions: string[];
  suppliers: number[];
  role: string;
  roleAuth0Id: string;
}

export interface AppStorage {
  dataUser: DataUser;
  tokenClaims: string;
  baseUrl: string;
}
