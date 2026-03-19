//export enum Role {'User','Admin'};
export type Role = 'User' | 'Admin';

export interface IJwtPayload {
    id: string;
    name: string;
    email: string;
    organizacion: string;
    role: Role;
}

