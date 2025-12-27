export type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  createdAt?: string;
};

export type UserFormData = {
  name: string;
  email: string;
  phone: string;
  avatar?: string;
};
