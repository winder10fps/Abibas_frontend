import axios, { type InternalAxiosRequestConfig } from "axios";
import { BASE_URL } from "@/shared/config";
import { tokenStorage } from "@/shared/lib";
import { AUTH_ROUTES } from "../constans";

const PUBLIC_AUTH_PATHS: string[] = [
  AUTH_ROUTES.LOGIN,
  AUTH_ROUTES.REGISTER,
  AUTH_ROUTES.VERIFY,
  AUTH_ROUTES.FORGOT_PASSWORD,
  AUTH_ROUTES.RESET_PASSWORD
]


export const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})


type RetryConfig = InternalAxiosRequestConfig & {
  _retry?: boolean
}

type FailedRequest = {
  resolve: (token: string) => void
  reject: (error: unknown) => void
}

let isRefreshing = false
let failedQueue: FailedRequest[] = []

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach((request) => {
    if (error) {
      request.reject(error)
    } else if (token) {
      request.resolve(token)
    }
  })

  failedQueue = []
}


api.interceptors.request.use(
  (config) => {
    const token = tokenStorage.getAccessToken()

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)


api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const request = error.config as RetryConfig | undefined

    if (
      error.response?.status !== 401 ||
      !request ||
      request._retry ||
      request.url?.includes("/auth/")
    ) {
      return Promise.reject(error)
    }

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject })
      }).then((token) => {
        request.headers.Authorization = `Bearer ${token}`
        return api(request)
      })
    }

    request._retry = true
    isRefreshing = true

    try {
      const refreshToken = tokenStorage.getRefreshToken()

      if (!refreshToken) {
        throw new Error("No refresh token")
      }

      const { data } = await axios.post(
        `${BASE_URL}/auth/refresh`,
        { token: refreshToken }
      )

      const newAccessToken = data.accessTokenResponse
      const newRefreshToken = data.refreshToken

      tokenStorage.setTokens(
        newAccessToken,
        newRefreshToken,
        tokenStorage.isRemembered()
      )

      processQueue(null, newAccessToken)

      request.headers.Authorization = `Bearer ${newAccessToken}`

      return api(request)

    } catch (refreshError) {
      processQueue(refreshError)

      tokenStorage.removeTokens()

      if (!PUBLIC_AUTH_PATHS.includes(window.location.pathname)) {
        window.location.href = AUTH_ROUTES.LOGIN
      }

      return Promise.reject(refreshError)

    } finally {
      isRefreshing = false
    }
  }
)