export const environment = {
  production: false,
  msalConfig: {
    auth: {
      clientId: '02cdae32-1398-4ced-8b07-e99c770fce12',
      authority: 'https://login.microsoftonline.com/common',
    },
  },
  apiConfig: {
    scopes: ['User.Read'],
    uri: 'https://graph.microsoft.com/v1.0/me',
  },
};