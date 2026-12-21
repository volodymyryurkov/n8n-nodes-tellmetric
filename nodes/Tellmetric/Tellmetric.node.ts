import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';

export class Tellmetric implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Tellmetric',
		name: 'tellmetric',
		icon: { light: 'file:tellmetric.svg', dark: 'file:tellmetric.svg' },
		group: ['output'],
		version: 1,
		subtitle: '={{$parameter["eventName"]}}',
		description:
			'Send a conversion to Tellmetric, which ties it to the ad click and reports it to Meta, TikTok, Google Ads, Snapchat, Reddit, Spotify and X',
		defaults: {
			name: 'Tellmetric',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'tellmetricApi', required: true }],
		requestDefaults: {
			baseURL: '={{$credentials.baseUrl}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [{ name: 'Event', value: 'event' }],
				default: 'event',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['event'] } },
				options: [
					{
						name: 'Send',
						value: 'send',
						action: 'Send an event',
						description: 'Record a conversion and report it to the ad platform the click came from',
						routing: { request: { method: 'POST', url: '/track/event' } },
					},
				],
				default: 'send',
			},
			{
				displayName: 'Event Name',
				name: 'eventName',
				type: 'string',
				required: true,
				default: '',
				placeholder: 'Deposit',
				description:
					'For example Lead, CompleteRegistration, Purchase, Deposit or Subscribe. Tellmetric maps it to each platform\'s standard event.',
				displayOptions: { show: { resource: ['event'], operation: ['send'] } },
				routing: { send: { type: 'body', property: 'event_name' } },
			},
			{
				displayName: 'Additional Fields',
				name: 'additionalFields',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: { show: { resource: ['event'], operation: ['send'] } },
				options: [
					{
						displayName: 'Click ID',
						name: 'clickId',
						type: 'string',
						default: '',
						description: 'The Tellmetric click ID your own bot received in /start',
						routing: { send: { type: 'body', property: 'click_id' } },
					},
					{
						displayName: 'Currency',
						name: 'currency',
						type: 'string',
						default: 'EUR',
						description: 'Three-letter code, such as EUR or USD',
						routing: { send: { type: 'body', property: 'currency' } },
					},
					{
						displayName: 'Email',
						name: 'email',
						type: 'string',
						placeholder: 'name@email.com',
						default: '',
						description: 'Sent to the platforms hashed with SHA-256, never in plain text',
						routing: { send: { type: 'body', property: 'email' } },
					},
					{
						displayName: 'Event ID',
						name: 'eventId',
						type: 'string',
						default: '',
						description:
							'Your own unique ID for this event, such as an order number. Sending the same ID twice records it once.',
						routing: { send: { type: 'body', property: 'event_id' } },
					},
					{
						displayName: 'External ID',
						name: 'externalId',
						type: 'string',
						default: '',
						description: 'Your own ID for the person, such as a user ID in your platform',
						routing: { send: { type: 'body', property: 'external_id' } },
					},
					{
						displayName: 'First Name',
						name: 'firstName',
						type: 'string',
						default: '',
						routing: { send: { type: 'body', property: 'first_name' } },
					},
					{
						displayName: 'Last Name',
						name: 'lastName',
						type: 'string',
						default: '',
						routing: { send: { type: 'body', property: 'last_name' } },
					},
					{
						displayName: 'Phone',
						name: 'phone',
						type: 'string',
						default: '',
						description: 'With the country code, such as +31612345678. Sent hashed.',
						routing: { send: { type: 'body', property: 'phone' } },
					},
					{
						displayName: 'Telegram User ID',
						name: 'telegramUserId',
						type: 'number',
						default: 0,
						description:
							'The numeric Telegram user ID of the person. Tellmetric finds the ad click they joined or started your bot from.',
						routing: { send: { type: 'body', property: 'telegram_user_id' } },
					},
					{
						displayName: 'Value',
						name: 'value',
						type: 'number',
						typeOptions: { minValue: 0, numberPrecision: 2 },
						default: 0,
						description: 'The amount of a deposit or purchase',
						routing: { send: { type: 'body', property: 'value' } },
					},
				],
			},
		],
	};
}
