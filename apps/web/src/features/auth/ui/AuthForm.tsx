import type { AuthRequestData } from '@/entities/auth'
import { ButtonFrame, ButtonText } from '@tamagui/button'
import { Text, View } from '@tamagui/core'
import { Form } from '@tamagui/form'
import { Input } from '@tamagui/input'
import { isAxiosError } from 'axios'

import { useLogin } from '../model/useLogin'
import { useRegister } from '../model/useRegister'

const inputClassName =
  'h-11.5 rounded-xl border border-muted bg-field px-3.5 text-body text-foreground focus:border-accent'

export function AuthForm() {
  const login = useLogin()
  const register = useRegister()
  const [isLogin, setIsLogin] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [form, setForm] = useState<AuthRequestData>({
    login: '',
    password: '',
  })
  const formRef = useRef<HTMLFormElement>(null)

  const isPending = register.isPending || login.isPending

  async function handleSubmitForm() {
    if (isPending || !formRef.current?.reportValidity()) return

    setError('')
    setNotice('')
    const mutation = isLogin ? login : register

    try {
      if (isLogin) {
        await login.mutateAsync(form)
      } else {
        await register.mutateAsync(form)
        setForm((previous) => ({ ...previous, password: '' }))
        setIsLogin(true)
        setNotice('Аккаунт создан. Войди, чтобы продолжить.')
      }
    } catch (cause) {
      const status = isAxiosError(cause) ? cause.response?.status : undefined
      if (isLogin && status === 401) {
        setError('Неверный логин или пароль.')
      } else if (!isLogin && status === 409) {
        setError('Этот логин уже занят.')
      } else {
        setError('Не удалось выполнить запрос. Попробуй ещё раз.')
      }
    } finally {
      mutation.reset()
    }
  }

  function switchMode() {
    if (isPending) return

    setIsLogin((previous) => !previous)
    setError('')
    setNotice('')
  }

  return (
    <View>
      <Text
        render="h1"
        id="entry-title"
        className="mb-6 text-heading text-foreground"
      >
        {isLogin ? 'Вход' : 'Создать аккаунт'}
      </Text>

      <Form ref={formRef} onSubmit={handleSubmitForm} className="gap-4">
        <Input
          className={inputClassName}
          id="login"
          name="login"
          value={form.login}
          onChangeText={(login) =>
            setForm((previous) => ({ ...previous, login }))
          }
          autoComplete="username"
          autoCapitalize="none"
          autoCorrect={false}
          required
          placeholder="Логин"
          minLength={3}
          maxLength={32}
          pattern={isLogin ? undefined : '[a-zA-Z0-9_]+'}
        />
        <Input
          className={inputClassName}
          id="password"
          name="password"
          value={form.password}
          onChangeText={(password) =>
            setForm((previous) => ({ ...previous, password }))
          }
          type="password"
          secureTextEntry
          placeholder="Пароль"
          autoComplete={isLogin ? 'current-password' : 'new-password'}
          required
          minLength={isLogin ? 1 : 8}
          maxLength={128}
        />
        {error && (
          <Text role="alert" className="text-error">
            {error}
          </Text>
        )}
        {notice && (
          <Text role="status" className="text-accent">
            {notice}
          </Text>
        )}
        <ButtonFrame
          render={<button type="submit" />}
          disabled={isPending}
          aria-disabled={isPending}
          className="mt-1.5 min-h-11.5 cursor-pointer rounded-xl bg-action-start bg-linear-135 from-action-start to-action-end focus-visible:outline-2 focus-visible:outline-accent aria-disabled:opacity-70"
        >
          <ButtonText className="text-action text-background">
            {isPending
              ? 'Подождите…'
              : isLogin
                ? 'Войти'
                : 'Зарегистрироваться'}
          </ButtonText>
        </ButtonFrame>
      </Form>

      <View className="mt-5 flex-row flex-wrap items-center justify-center gap-1.5">
        <Text className="text-caption text-muted">
          {isLogin ? 'Нет аккаунта?' : 'Уже есть аккаунт?'}
        </Text>
        <ButtonFrame
          render={<button type="button" />}
          disabled={isPending}
          aria-disabled={isPending}
          onPress={isPending ? undefined : switchMode}
          className="cursor-pointer p-1.25 focus-visible:outline-2 focus-visible:outline-accent"
        >
          <ButtonText className="text-caption text-accent">
            {isLogin ? 'Создать аккаунт' : 'Войти'}
          </ButtonText>
        </ButtonFrame>
      </View>
    </View>
  )
}
