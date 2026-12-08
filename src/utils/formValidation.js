export const initialFormData = { name: '', email: '', phone: '', topic: '', comment: '', consent: false };
export function normalizeDraft(value) {
  const draft = { ...initialFormData };
  for (const key of ['name', 'email', 'phone', 'topic', 'comment']) if (typeof value?.[key] === 'string') draft[key] = value[key];
  // Согласие запрашивается заново после перезагрузки.
  return draft;
}
export function validateOrderForm(formData) {
  const errors = {};
  const { name, email, phone, topic, comment, consent } = formData;
  if (name.trim().length < 2 || name.trim().length > 100) errors.name = 'Имя должно содержать от 2 до 100 символов.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || email.length > 254) errors.email = 'Введите корректный e-mail.';
  const digits = phone.replace(/\D/g, '');
  if (!/^\+?[\d\s()-]+$/.test(phone.trim()) || digits.length < 10 || digits.length > 15) errors.phone = 'Введите номер телефона из 10–15 цифр.';
  if (!topic.trim()) errors.topic = 'Выберите товар или тему заявки.';
  if (comment.trim().length > 500) errors.comment = 'Комментарий должен быть не длиннее 500 символов.';
  if (consent !== true) errors.consent = 'Подтвердите согласие на обработку данных.';
  return errors;
}
