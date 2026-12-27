import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
	Icon,
} from 'n8n-workflow';

const RAPIDAPI_HOST = 'unified-multi-ats-jobs-salary-hiring-intelligence.p.rapidapi.com';

export class RoleSignalApi implements ICredentialType {
	name = 'roleSignalApi';

	displayName = 'ATS Hiring Signals (RoleSignal) API';

	icon: Icon = { light: 'file:rolesignal.svg', dark: 'file:rolesignal.dark.svg' };

	documentationUrl =
		'https://rapidapi.com/HYunLe/api/unified-multi-ats-jobs-salary-hiring-intelligence';

	properties: INodeProperties[] = [
		{
			displayName: 'RapidAPI Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description:
				'Your RapidAPI key subscribed to ATS Hiring Signals (RoleSignal). The free plan includes monthly trial calls.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'x-rapidapi-key': '={{$credentials.apiKey}}',
				'x-rapidapi-host': RAPIDAPI_HOST,
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: `https://${RAPIDAPI_HOST}`,
			url: '/detect',
			method: 'GET',
			qs: {
				company: 'stripe.com',
			},
		},
	};
}
