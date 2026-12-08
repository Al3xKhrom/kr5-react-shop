import { validateOrderForm } from '../utils/formValidation.js';
// Учебный mock: настоящих сетевых запросов и сохранения персональных данных нет.
// В дальнейшем здесь можно реализовать POST /api/orders.
export async function submitOrder(formData, { signal } = {}) {
  if (Object.keys(validateOrderForm(formData)).length) throw new Error('Проверьте данные заявки.');
  await new Promise((resolve, reject) => {
    if (signal?.aborted) { reject(new DOMException('Запрос отменён', 'AbortError')); return; }
    function abort() { clearTimeout(timer); signal?.removeEventListener('abort', abort); reject(new DOMException('Запрос отменён', 'AbortError')); }
    const timer = setTimeout(() => { signal?.removeEventListener('abort', abort); resolve(); }, 650);
    signal?.addEventListener('abort', abort, { once: true });
  });
  return { id: `SP-${Date.now().toString(36).toUpperCase()}`, status: 'prepared' };
}
