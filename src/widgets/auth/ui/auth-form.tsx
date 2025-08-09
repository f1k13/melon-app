import { Text, View } from 'react-native';
import Input from '../../../shared/ui/text-field.tsx';
import { UseFormReturn } from 'react-hook-form';
import { TAuthFormValues } from '../../../entities/auth/model/auth.model.ts';
import Button from '../../../shared/ui/button.tsx';

type TProps = UseFormReturn<TAuthFormValues> & {
  changeAuthMode: () => void;
  authMode: 'signUp' | 'signIn';
  onSubmit: () => void;
};

export default function AuthForm({
  changeAuthMode,
  authMode,
  onSubmit,
  ...formProps
}: TProps) {
  const {
    watch,
    formState: { errors },
    setValue,
  } = formProps;
  return (
    <View className={'mt-4 flex flex-col gap-4'}>
      <Input
        value={watch('email')}
        variant={'outline'}
        error={errors.email?.message}
        isRequired
        placeholder={'Введите почту'}
        onChangeText={value =>
          setValue('email', value, { shouldValidate: true })
        }
      />
      <Input
        value={watch('phoneNumber')}
        variant={'outline'}
        placeholder={'Введите номер телефона'}
        onChangeText={value => setValue('phoneNumber', value)}
      />
      <Input
        value={watch('password')}
        variant={'outline'}
        placeholder={'Введите пароль'}
        isRequired
        onChangeText={value =>
          setValue('password', value, { shouldValidate: true })
        }
      />
      <View className={'flex items-center flex-row justify-end w-full '}>
        <Text className={'text-white'}>
          {authMode === 'signUp' ? 'Нет аккаунта? ' : 'Есть аккаунт? '}
        </Text>
        <Button variant={'transparent'} onPress={changeAuthMode}>
          <Text className={'text-primary'}>
            {authMode === 'signUp' ? ' Вход' : ' Регистрация'}
          </Text>
        </Button>
      </View>
      <Button onPress={onSubmit}>
        {authMode === 'signUp' ? ' Регистрация' : ' Вход'}
      </Button>
    </View>
  );
}
