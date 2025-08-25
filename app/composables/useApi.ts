export function useApi() {
  const config = useRuntimeConfig()
  // Base URL desde runtimeConfig
  const baseURL = config.public.apiBase || 'http://127.0.0.1:8000/api/v1'

  async function request<T>(
    url: string,
    options: {
      method: 'get' | 'post' | 'put' | 'delete'
      body?: any
      params?: Record<string, any>
      headers?: Record<string, string>
    }
  ): Promise<T> {
    try {
      return await $fetch<T>(url, {
        baseURL,
        method: options.method || 'get',
        body: options.body,
        query: options.params,
        headers: {
          'Content-Type': 'application/json',
          ...(options.headers || {}),
        },
      })
    } catch (err) {
      console.error('API Error:', err)
      throw err
    }
  }

  return {
    get: <T>(url: string, params?: any, headers?: any) => request<T>(url, { method: 'get', params, headers }),
    post: <T, B = any>(url: string, body?: B, headers?: any) => request<T>(url, { method: 'post', body, headers }),
    put: <T, B = any>(url: string, body?: B, headers?: any) => request<T>(url, { method: 'put', body, headers }),
    del: <T>(url: string, headers?: any) => request<T>(url, { method: 'delete', headers }),
  }
}
