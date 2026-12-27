import type {
	IDataObject,
	IExecuteFunctions,
	IHttpRequestOptions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
} from 'n8n-workflow';
import { NodeConnectionTypes, NodeOperationError } from 'n8n-workflow';

const RAPIDAPI_HOST = 'unified-multi-ats-jobs-salary-hiring-intelligence.p.rapidapi.com';
const BASE_URL = `https://${RAPIDAPI_HOST}`;

function parseList(value: unknown): string[] {
	if (typeof value !== 'string') return [];
	return value
		.split(',')
		.map((item) => item.trim())
		.filter((item) => item.length > 0);
}

function formatErrorMessage(error: unknown): string {
	const err = error as { httpCode?: number | string; message?: string };
	const code = Number(err?.httpCode);
	if (code === 401 || code === 403) {
		return 'Authentication failed. Check your RapidAPI key and active subscription to ATS Hiring Signals (RoleSignal).';
	}
	if (code === 429) {
		return 'Rate limit or monthly quota reached on RapidAPI. Wait briefly or upgrade your plan.';
	}
	return err?.message || 'ATS Hiring Signals (RoleSignal) request failed';
}

export class RoleSignal implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'ATS Hiring Signals (RoleSignal)',
		name: 'roleSignal',
		icon: { light: 'file:rolesignal.svg', dark: 'file:rolesignal.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"]}}',
		description:
			'Detect 17 ATS platforms and query normalized open jobs, salary bands, and tech signals',
		defaults: {
			name: 'ATS Hiring Signals (RoleSignal)',
		},
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		usableAsTool: true,
		credentials: [
			{
				name: 'roleSignalApi',
				required: true,
			},
		],
		properties: [
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Detect Company ATS',
						value: 'detect',
						action: 'Detect company ats platform',
						description: 'Identify which of 17 ATS platforms a company uses',
					},
					{
						name: 'Screen Companies',
						value: 'screen',
						action: 'Screen companies for hiring signals',
						description: 'Batch summarize open roles across up to 10 companies',
					},
					{
						name: 'Search Jobs',
						value: 'jobs',
						action: 'Search normalized ats jobs',
						description: 'Fetch open jobs across 17 ATS platforms or the global index',
					},
				],
				default: 'detect',
			},
			{
				displayName: 'Company',
				name: 'company',
				type: 'string',
				default: 'stripe.com',
				required: true,
				description: 'Company domain, slug, work email, or name to detect',
				displayOptions: {
					show: {
						operation: ['detect'],
					},
				},
			},
			{
				displayName: 'Companies',
				name: 'screenCompanies',
				type: 'string',
				default: 'ramp.com, datadoghq.com',
				required: true,
				description: 'Comma-separated company domains or names (up to 10)',
				displayOptions: {
					show: {
						operation: ['screen'],
					},
				},
			},
			{
				displayName: 'Additional Fields',
				name: 'jobsOptions',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: {
						operation: ['jobs'],
					},
				},
				options: [
					{
						displayName: 'ATS Platforms',
						name: 'platforms',
						type: 'string',
						default: '',
						description: 'Optional comma-separated ATS filter (for example, greenhouse, ashby, lever)',
					},
					{
						displayName: 'Board Region',
						name: 'boardRegion',
						type: 'options',
						options: [
							{ name: 'All Regions', value: 'all' },
							{ name: 'EU Boards', value: 'eu' },
							{ name: 'US Boards', value: 'us' },
						],
						default: 'all',
						description: 'Filter regional ATS career board endpoints',
					},
					{
						displayName: 'Companies',
						name: 'companies',
						type: 'string',
						default: '',
						description: 'Comma-separated company domains or names (for example, ramp.com, stripe.com)',
					},
					{
						displayName: 'Departments',
						name: 'departments',
						type: 'string',
						default: '',
						description: 'Optional comma-separated department filters',
					},
					{
						displayName: 'Exclude Keywords',
						name: 'excludeKeywords',
						type: 'string',
						default: '',
						description: 'Optional comma-separated title keywords to exclude',
					},
					{
						displayName: 'Include Description',
						name: 'includeDescription',
						type: 'boolean',
						default: false,
						description: 'Whether to include full job description text',
					},
					{
						displayName: 'Locations',
						name: 'locations',
						type: 'string',
						default: '',
						description: 'Optional comma-separated locations (for example, San Francisco, London)',
					},
					{
						displayName: 'Max Items',
						name: 'maxItems',
						type: 'number',
						default: 25,
						typeOptions: { minValue: 1, maxValue: 100 },
						description: 'Maximum number of jobs to return',
					},
					{
						displayName: 'Max Jobs Per Company',
						name: 'maxJobsPerCompany',
						type: 'number',
						default: 0,
						description: 'Optional per-company cap (0 disables cap)',
					},
					{
						displayName: 'Min Salary (USD)',
						name: 'minSalaryUsd',
						type: 'number',
						default: 0,
						description: 'Optional minimum annual salary in USD (0 disables filter)',
					},
					{
						displayName: 'Must Mention Tech',
						name: 'mustMentionTech',
						type: 'string',
						default: '',
						description: 'Optional comma-separated tech keywords required in job descriptions',
					},
					{
						displayName: 'Posted Within Days',
						name: 'postedWithinDays',
						type: 'number',
						default: 0,
						description: 'Optional recency window in days (0 disables filter)',
					},
					{
						displayName: 'Remote Only',
						name: 'remoteOnly',
						type: 'boolean',
						default: false,
						description: 'Whether to return only remote positions',
					},
					{
						displayName: 'Search All Companies',
						name: 'searchAllCompanies',
						type: 'boolean',
						default: false,
						description: 'Whether to query across the global multi-ATS job index',
					},
					{
						displayName: 'Title Keywords',
						name: 'titleKeywords',
						type: 'string',
						default: '',
						description: 'Optional comma-separated job title keywords (for example, engineer, sales)',
					},
					{
						displayName: 'YC Companies Only',
						name: 'ycOnly',
						type: 'boolean',
						default: false,
						description: 'Whether to filter results to Y Combinator companies',
					},
				],
			},
			{
				displayName: 'Additional Fields',
				name: 'screenOptions',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: {
						operation: ['screen'],
					},
				},
				options: [
					{
						displayName: 'ATS Platforms',
						name: 'platforms',
						type: 'string',
						default: '',
						description: 'Optional comma-separated ATS filter (for example, greenhouse, ashby, lever)',
					},
					{
						displayName: 'Board Region',
						name: 'boardRegion',
						type: 'options',
						options: [
							{ name: 'All Regions', value: 'all' },
							{ name: 'EU Boards', value: 'eu' },
							{ name: 'US Boards', value: 'us' },
						],
						default: 'all',
						description: 'Filter regional ATS career board endpoints',
					},
					{
						displayName: 'Remote Only',
						name: 'remoteOnly',
						type: 'boolean',
						default: false,
						description: 'Whether to return only remote positions',
					},
					{
						displayName: 'Title Keywords',
						name: 'titleKeywords',
						type: 'string',
						default: '',
						description: 'Optional comma-separated job title keywords (for example, engineer, sales)',
					},
				],
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		for (let i = 0; i < items.length; i++) {
			try {
				const operation = this.getNodeParameter('operation', i) as string;
				let requestOptions: IHttpRequestOptions;

				if (operation === 'detect') {
					const company = (this.getNodeParameter('company', i) as string).trim();
					requestOptions = {
						method: 'GET',
						url: `${BASE_URL}/detect`,
						qs: { company },
						headers: { 'x-rapidapi-host': RAPIDAPI_HOST },
						json: true,
					};
				} else if (operation === 'screen') {
					const opts = this.getNodeParameter('screenOptions', i, {}) as IDataObject;
					const body: IDataObject = {
						companies: parseList(this.getNodeParameter('screenCompanies', i) as string),
					};
					const platforms = parseList(opts.platforms);
					const titleKeywords = parseList(opts.titleKeywords);
					const boardRegion = String(opts.boardRegion ?? 'all');
					if (platforms.length > 0) body.platforms = platforms;
					if (titleKeywords.length > 0) body.titleKeywords = titleKeywords;
					if (boardRegion !== 'all') body.boardRegion = boardRegion;
					if (opts.remoteOnly) body.remoteOnly = true;

					requestOptions = {
						method: 'POST',
						url: `${BASE_URL}/screen`,
						body,
						headers: {
							'x-rapidapi-host': RAPIDAPI_HOST,
							'Content-Type': 'application/json',
						},
						json: true,
					};
				} else if (operation === 'jobs') {
					const opts = this.getNodeParameter('jobsOptions', i, {}) as IDataObject;
					const body: IDataObject = {
						includeDescription: opts.includeDescription ?? false,
						maxItems: Number(opts.maxItems ?? 25),
					};
					const companies = parseList(opts.companies);
					const platforms = parseList(opts.platforms);
					const titleKeywords = parseList(opts.titleKeywords);
					const excludeKeywords = parseList(opts.excludeKeywords);
					const locations = parseList(opts.locations);
					const departments = parseList(opts.departments);
					const mustMentionTech = parseList(opts.mustMentionTech);
					const boardRegion = String(opts.boardRegion ?? 'all');
					const minSalaryUsd = Number(opts.minSalaryUsd ?? 0);
					const postedWithinDays = Number(opts.postedWithinDays ?? 0);
					const maxJobsPerCompany = Number(opts.maxJobsPerCompany ?? 0);

					if (companies.length > 0) body.companies = companies;
					if (opts.searchAllCompanies) body.searchAllCompanies = true;
					if (platforms.length > 0) body.platforms = platforms;
					if (titleKeywords.length > 0) body.titleKeywords = titleKeywords;
					if (excludeKeywords.length > 0) body.excludeKeywords = excludeKeywords;
					if (locations.length > 0) body.locations = locations;
					if (departments.length > 0) body.departments = departments;
					if (mustMentionTech.length > 0) body.mustMentionTech = mustMentionTech;
					if (boardRegion !== 'all') body.boardRegion = boardRegion;
					if (minSalaryUsd > 0) body.minSalaryUsd = minSalaryUsd;
					if (postedWithinDays > 0) body.postedWithinDays = postedWithinDays;
					if (maxJobsPerCompany > 0) body.maxJobsPerCompany = maxJobsPerCompany;
					if (opts.remoteOnly) body.remoteOnly = true;
					if (opts.ycOnly) body.ycOnly = true;

					requestOptions = {
						method: 'POST',
						url: `${BASE_URL}/jobs`,
						body,
						headers: {
							'x-rapidapi-host': RAPIDAPI_HOST,
							'Content-Type': 'application/json',
						},
						json: true,
					};
				} else {
					throw new NodeOperationError(this.getNode(), `Unsupported operation: ${operation}`, {
						itemIndex: i,
					});
				}

				const response = (await this.helpers.httpRequestWithAuthentication.call(
					this,
					'roleSignalApi',
					requestOptions,
				)) as IDataObject | IDataObject[];

				const executionData = this.helpers.constructExecutionMetaData(
					this.helpers.returnJsonArray(response),
					{ itemData: { item: i } },
				);
				returnData.push(...executionData);
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({
						json: { error: formatErrorMessage(error) },
						pairedItem: { item: i },
					});
					continue;
				}
				throw new NodeOperationError(this.getNode(), formatErrorMessage(error), {
					itemIndex: i,
				});
			}
		}

		return [returnData];
	}
}
