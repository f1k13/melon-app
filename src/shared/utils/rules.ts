import { isEmailValid } from './validators.ts';

export const emailRules = {
  required: 'Email обязателен',
  validate: (value: string) => isEmailValid(value) || 'Некорректный email',
};

export const passwordRules = {
  required: 'Пароль обязателен',
  minLength: {
    value: 6,
    message: 'Минимум 6 символов',
  },
};
