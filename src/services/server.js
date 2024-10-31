import {
	InteractionRequiredAuthError,
	PublicClientApplication,
} from "@azure/msal-browser";
import axios from "axios";
import { loginRequest } from "../authConfig";
import { msalConfig } from "../authConfig";

// Generic interceptor class
//we might want to transform the request or response data before it is sent or received
class Interceptor {
	instance;

	constructor() {
		this.instance = axios.create();
		this.instance.interceptors.request.use(this.requestInterceptor);
		this.instance.interceptors.response.use(this.responseInterceptor);
	}

	async requestInterceptor(
		config,
	) {
		const publicClientApplication =
			await PublicClientApplication.createPublicClientApplication(msalConfig);
		const account = publicClientApplication.getAllAccounts()[0];
		const accessTokenRequest = {
			...loginRequest,
			account: account,
		};

		try {
			if (account) {
				const tokenReponse =
					await publicClientApplication.acquireTokenSilent(accessTokenRequest);
				config.headers.Authorization = `Bearer ${tokenReponse.accessToken}`;
			}
		} catch (error) {
			if (error instanceof InteractionRequiredAuthError) {
				publicClientApplication.acquireTokenRedirect(accessTokenRequest);
			} else {
				console.log(error);
			}
		}

		return config;
	}

	responseInterceptor(response) {
		// Add any response intercept logic here
		return response;
	}

	// Add a method to expose the axios instance
	getInstance() {
		return this.instance;
	}
}

// Server calls class with static methods
// biome-ignore lint/complexity/noStaticOnlyClass: <explanation>
class ServerCalls {
	static axiosInstance;

	static initialize() {
		const interceptor = new Interceptor();
		ServerCalls.axiosInstance = interceptor.getInstance();
	}

	static async get(url, config) {
		const response = await ServerCalls.axiosInstance.get(url, config);
		return response.data;
	}

	static async post(
		url,
		data,
		config,
	) {
		const response = await ServerCalls.axiosInstance.post(url, data, config);
		return response.data;
	}

	static async patch(
		url,
		data,
		config,
	) {
		const response = await ServerCalls.axiosInstance.patch(
			url,
			data,
			config,
		);
		return response.data;
	}

	static async delete(url, config) {
		const response = await ServerCalls.axiosInstance.delete(url, config);
		return response.data;
	}

	static async put(
		url,
		data,
		config,
	) {
		const response = await ServerCalls.axiosInstance.put(url, data, config);
		return response.data;
	}
	// Add more static API methods as needed
}

export { ServerCalls };