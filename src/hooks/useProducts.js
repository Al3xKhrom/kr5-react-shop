import { useEffect, useState } from 'react';
import { getProducts, getProductById } from '../api/productsApi.js';
export function useProducts(productId) {
  const [reloadKey, setReloadKey] = useState(0);
  const [result, setResult] = useState({ productId, reloadKey, data: null, error: '', isLoading: true });
  useEffect(() => {
    const controller = new AbortController();
    const options = { signal: controller.signal };
    const request = productId === undefined ? getProducts(options) : getProductById(productId, options);
    request.then(data => {
      if (!controller.signal.aborted) setResult({ productId, reloadKey, data, error: '', isLoading: false });
    }).catch(error => {
      if (!controller.signal.aborted) setResult({ productId, reloadKey, data: null, error: error.message || 'Ошибка загрузки', isLoading: false });
    });
    return () => controller.abort();
  }, [productId, reloadKey]);
  const current = result.productId === productId && result.reloadKey === reloadKey ? result : { data: null, error: '', isLoading: true };
  return { ...current, retry: () => setReloadKey(key => key + 1) };
}
