export interface IUser {
  id: string;
  email: string | null;
  phoneNumber: string | null;
  password: string;
}

export interface IUserProfile {
  id: string;
  userId: string;
  birthday: string;
  nickname: string;
  bio: string;
  createdAt: string;
  updatedAt: string;
}

export interface IUserWithProfile {
  user: IUser;
  profile: IUserProfile;
}
