import {
  AxiosInstance,
  AxiosInterceptorManager,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios';
import { defaultHttpClient } from './client';

type TInterceptorArgs<T> = Parameters<AxiosInterceptorManager<T>['use']>;
type TRequestInterceptorArgs = TInterceptorArgs<InternalAxiosRequestConfig>;
type TResponseInterceptorArgs = TInterceptorArgs<AxiosResponse>;

interface IInterceptorsOptions {
  request?: TRequestInterceptorArgs[];
  response?: TResponseInterceptorArgs[];
}

interface ICustomHttpClientInterceptorsParams {
  interceptors?: IInterceptorsOptions;
}

/**
 * Generates a custom HTTP client by creating a new Axios instance
 * with the provided configuration and applying the specified interceptors.
 *
 * @param config - The Axios request configuration for the custom client.
 * @param interceptors - An object containing arrays of request and response
 *                       interceptors to be applied to the custom client.
 *
 * @returns A new Axios instance configured with the specified settings and
 *          interceptors.
 */
export function generateCustomHttpClient(
  config: AxiosRequestConfig,
  { interceptors }: ICustomHttpClientInterceptorsParams = {}
): AxiosInstance {
  const client = defaultHttpClient.create(config);

  interceptors?.request?.forEach((args) => {
    client.interceptors.request.use(...args);
  });

  interceptors?.response?.forEach((args) => {
    client.interceptors.response.use(...args);
  });

  return client;
}

/* ---------- Functions to set request and response interceptors ---------- */

export function req(...args: TRequestInterceptorArgs): TRequestInterceptorArgs {
  return args;
}

export function res(
  ...args: TResponseInterceptorArgs
): TResponseInterceptorArgs {
  return args;
}

export function reqFullfilled(
  onFullfilled: TRequestInterceptorArgs[0],
  options?: TRequestInterceptorArgs[2]
): TRequestInterceptorArgs {
  return [onFullfilled, undefined, options];
}

export function resFullfilled(
  onFullfilled: TResponseInterceptorArgs[0]
): TResponseInterceptorArgs {
  return [onFullfilled, undefined];
}

export function reqRejected(
  onRejected: TRequestInterceptorArgs[1],
  options: TRequestInterceptorArgs[2]
): TRequestInterceptorArgs {
  return [undefined, onRejected, options];
}

export function resRejected(
  onRejected: TResponseInterceptorArgs[1]
): TResponseInterceptorArgs {
  return [undefined, onRejected];
}
