// util pembungkus fetch dengan timeout & JSON parsing aman
export type HttpMethod = 'GET'|'POST'|'PUT'|'PATCH'|'DELETE'

export class ApiError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.status = status
  }
}

export async function request<T>(
  url: string,
  opts: { method?: HttpMethod; headers?: Record<string,string>; body?: any; timeoutMs?: number } = {}
): Promise<T> {
  const { method='GET', headers={}, body, timeoutMs=15000 } = opts

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)

  let res: Response
  try {
    res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', ...headers },
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    })
  } finally {
    clearTimeout(timer)
  }

  const text = await res.text()
  const json = text ? JSON.parse(text) : null

  if (!res.ok) {
    const msg = json?.message || json?.error || `HTTP ${res.status}`
    throw new ApiError(msg, res.status)
  }
  return json as T
}
