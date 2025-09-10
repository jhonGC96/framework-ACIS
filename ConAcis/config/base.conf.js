process.env.DATAMANAGER_BASE_URL =
    'https://datamanager.globaldevtools.bbva.com/data-manager-api/namespaces/DemoACIS';
process.env.DATAMANAGER_HEADERS = '{"Authorization": "ZDQyc3F1Y25sNTpldHNqMlFWZzNkNXVQSlZmMlpEejg2b25Td1hsUWZ4ZTZUN1AwNXo5"}';
export const config = {
  baseUrl: 'https://the-internet.herokuapp.com',
  cucumberOpts: {
    tagExpression: '@login'
  }
};
