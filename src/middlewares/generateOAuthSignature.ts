import CryptoJS from "crypto-js";

// Function to generate OAuth signature
export const generateOAuthSignature = (url: string, method: string = 'GET', params: Record<string, any> = {}) => {
    const nonce = Math.random().toString(36).substring(2);
    const timestamp = Math.floor(Date.now() / 1000);

    const oauthParams = {
        oauth_consumer_key: process.env.NEXT_PUBLIC_CUSTOMER_KEY || '',
        oauth_nonce: nonce,
        oauth_signature_method: 'HMAC-SHA1',
        oauth_timestamp: timestamp,
        oauth_version: '1.0',
    };

    const allParams: Record<string, any> = { ...oauthParams, ...params };

    const paramString = Object.keys(allParams)
        .sort()
        .map((key: string) => `${encodeURIComponent(key)}=${encodeURIComponent(allParams[key])}`)
        .join('&');

    const baseUrl = url.split('?')[0];
    const baseString = `${method.toUpperCase()}&${encodeURIComponent(baseUrl)}&${encodeURIComponent(paramString)}`;
    const signingKey = `${encodeURIComponent(process.env.NEXT_PUBLIC_CUSTOMER_SECRET || '')}&`;

    const signature = CryptoJS.HmacSHA1(baseString, signingKey).toString(CryptoJS.enc.Base64);

    return { ...oauthParams, oauth_signature: encodeURIComponent(signature) };
};