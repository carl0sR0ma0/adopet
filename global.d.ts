declare module "*.png" {
  const value: string;
  export default value;
}

declare module "*.svg" {
  const value: string;
  export default value;
}

declare module "*.css" {
  const context: string;
  export default context;
}

declare module "simple-auth-storage" {
  export const generateToken: () => string;
  export const saveUser: (user: User, token: string) => void;
  export const getUser: () => User | null;
  export const isLoggedIn: () => boolean;
}
