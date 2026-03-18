import axios, { AxiosInstance } from 'axios';
import {
  onFullFilledAuthRequestInterceptor,
  onRejectedAuthResponseInterceptor,
} from './interceptors/auth';
import {
  onFullFilledGlobalRequestInterceptor,
  onRejectedGlobalResponseInterceptor,
} from './interceptors/global';
import { generateCustomHttpClient, reqFullfilled, resRejected } from './utils';

const DEFAULT_TIMEOUT_IN_MS = 10_000;

/**
 * Default configuration for the HTTP client used across the application.
 */
export const defaultHttpClient = axios.create({
  adapter: 'fetch',
  timeout: DEFAULT_TIMEOUT_IN_MS,
  validateStatus: () => true, // Accept all HTTP status codes as valid
});

// Attach global interceptors
defaultHttpClient.interceptors.request.use(
  onFullFilledGlobalRequestInterceptor
);
defaultHttpClient.interceptors.response.use(
  undefined,
  onRejectedGlobalResponseInterceptor
);

/**
 * An object containing pre-configured HTTP clients for different services.
 * Each client is set up with its own base URL and any necessary interceptors.
 *
 * To add a new service client, simply add a new entry to this object.
 * Example:
 * ```typescript
 * 'newService': generateCustomHttpClient(
 *   {
 *     baseURL: getServiceBaseUrl({
 *       basePrefix: process.env.NEXT_PUBLIC_NEW_SERVICE_BASE_PREFIX!,
 *     }),
 *   },
 *   {
 *     interceptors: {
 *       request: [reqFullfilled(yourRequestInterceptor)],
 *       response: [resRejected(yourResponseInterceptor)],
 *     },
 *   }
 * ),
 * ```
 */
const httpClient: Record<string, AxiosInstance> = {
  izmoAuth: generateCustomHttpClient(
    {
      baseURL: process.env.NEXT_PUBLIC_IZMO_AUTH_API_BASE_URL!,
    },
    {
      interceptors: {
        request: [reqFullfilled(onFullFilledAuthRequestInterceptor)],
        response: [resRejected(onRejectedAuthResponseInterceptor)],
      },
    }
  ),
  healthcareIntelligence: generateCustomHttpClient(
    {
      baseURL: process.env.NEXT_PUBLIC_HEALTHCARE_INTELLIGENCE_API_BASE_URL!,
    },
    {
      interceptors: {
        request: [reqFullfilled(onFullFilledAuthRequestInterceptor)],
        response: [resRejected(onRejectedAuthResponseInterceptor)],
      },
    }
  ),
  xColors: generateCustomHttpClient({
    baseURL: process.env.NEXT_PUBLIC_X_COLORS_API_BASE_URL!,
  }),
} as const;

export default httpClient;
