import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class TellmetricApi implements ICredentialType {
	name = 'tellmetricApi';

	displayName = 'Tellmetric API';

	icon = { light: 'file:../nodes/Tellmetric/tellmetric.svg', dark: 'file:../nodes/Tellmetric/tellmetric.svg' } as const;

	documentationUrl = 'https://github.com/volodymyryurkov/n8n-nodes-tellmetric?tab=readme-ov-file#credentials';

	properties: INodeProperties[] = [
		{
			displayName: 'Secret Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			description:
				'The workspace secret key from Tellmetric → Connections → "Create a new secret key". It starts with tm_.',
		},
		{
			displayName: 'Base URL',
			name: 'baseUrl',
			type: 'string',
			default: 'https://www.tellmetric.com',
			description: 'Change only if your workspace uses a custom domain',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: '={{$credentials.baseUrl}}',
			url: '/track/key',
		},
	};
}
