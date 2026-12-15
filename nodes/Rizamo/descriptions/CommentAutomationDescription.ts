import type { INodeProperties } from 'n8n-workflow';

const show = (operation: string[]) => ({ show: { resource: ['commentAutomation'], operation } });

/** A collection's options in the order n8n shows them: by display name. */
const sorted = (properties: INodeProperties[]) =>
	[...properties].sort((a, b) => a.displayName.localeCompare(b.displayName));

export const commentAutomationOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['commentAutomation'] } },
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Answer comments with a keyword by private message, with a link',
				action: 'Create a comment automation',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Stop a comment automation and delete it with its runs',
				action: 'Delete a comment automation',
			},
			{
				name: 'Get',
				value: 'get',
				description: 'Get a comment automation with its numbers',
				action: 'Get a comment automation',
			},
			{
				name: 'Get Many',
				value: 'getAll',
				description: 'Get comment automations, newest first',
				action: 'Get many comment automations',
			},
			{
				name: 'Get Runs',
				value: 'getRuns',
				description: 'Get the comments an automation matched and what each one got',
				action: 'Get the runs of a comment automation',
			},
			{
				name: 'Test',
				value: 'test',
				description: 'See what a sample comment would get, with nothing sent',
				action: 'Test a comment automation',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Change what an automation answers or says, or pause and resume it',
				action: 'Update a comment automation',
			},
		],
		default: 'create',
	},
];

const keywordMatch: INodeProperties = {
	displayName: 'Keyword Match',
	name: 'match',
	type: 'options',
	options: [
		{
			name: 'Anywhere',
			value: 'contains',
			description: 'The keyword anywhere, even inside a longer word',
		},
		{
			name: 'Whole Comment',
			value: 'exact',
			description: 'The whole comment is the keyword, give or take punctuation',
		},
		{ name: 'Whole Word', value: 'word', description: 'As a whole word or phrase' },
	],
	default: 'word',
	description: 'How a comment must hold a keyword, in any case and with or without accents',
};

const settingsOptions: INodeProperties[] = [
	{
		displayName: 'Button Title',
		name: 'button',
		type: 'string',
		default: '',
		placeholder: 'Get the guide',
		description:
			'The title of the button under the message, up to 20 characters. Left out: Open link.',
	},
	{
		displayName: 'Direct Messages Too',
		name: 'directMessages',
		type: 'boolean',
		default: false,
		description:
			'Whether people who send the account a direct message with a keyword also get the message, once each',
	},
	{
		displayName: 'Exclude',
		name: 'exclude',
		type: 'string',
		default: '',
		placeholder: 'price, refund',
		description: 'A comment with any of these words, separated by commas, never triggers it',
	},
	{
		displayName: 'Follow Gate Ask',
		name: 'followGateAsk',
		type: 'string',
		typeOptions: { rows: 2 },
		default: '',
		placeholder: 'Follow us, then tap below to get it',
		description:
			'Instagram only. The first private reply asks them to follow and reply; their reply gets the message if they follow. Needs Follow Gate Reminder.',
	},
	{
		displayName: 'Follow Gate Reminder',
		name: 'followGateReminder',
		type: 'string',
		typeOptions: { rows: 2 },
		default: '',
		description: 'Instagram only. Sent once when they reply without following.',
	},
	{
		displayName: 'Link Reminder',
		name: 'linkReminder',
		type: 'string',
		typeOptions: { rows: 2 },
		default: '',
		placeholder: 'Did you get the guide?',
		description:
			'One more message, once, to people who did not open the link. Needs Tap First, a follow gate or Direct Messages Too.',
	},
	{
		displayName: 'Link Reminder After (Hours)',
		name: 'linkReminderHours',
		type: 'number',
		typeOptions: { minValue: 1, maxValue: 20 },
		default: 3,
		description: 'How long after the message the reminder goes',
	},
	{
		displayName: 'Mark Done',
		name: 'markDone',
		type: 'boolean',
		default: false,
		description:
			"Whether to mark the comment's thread done in the inbox once the private reply went out",
	},
	{
		displayName: 'No UTM Tags',
		name: 'noUtm',
		type: 'boolean',
		default: false,
		description:
			'Whether to leave the link without UTM tags. By default it gets the network as source, social as medium and the name as campaign.',
	},
	{
		displayName: 'Once Per Person',
		name: 'oncePerPerson',
		type: 'boolean',
		default: true,
		description: 'Whether each person gets one message, however many times they comment',
	},
	{
		displayName: 'Public Replies',
		name: 'publicReplies',
		type: 'string',
		typeOptions: { multipleValues: true, multipleValueButtonText: 'Add Reply' },
		default: [],
		description:
			'Up to 5. After the private reply, one of them is posted under the comment, picked at random. {{username}} becomes their name.',
	},
	{
		displayName: 'Tap First',
		name: 'tapFirst',
		type: 'string',
		typeOptions: { rows: 2 },
		default: '',
		placeholder: 'Your guide is ready',
		description:
			'The first private reply is this text with a button; the message with the link goes once they tap it or write back',
	},
	{
		displayName: 'UTM Campaign',
		name: 'utmCampaign',
		type: 'string',
		default: '',
		description: 'In place of the name as a slug',
	},
	{
		displayName: 'UTM Medium',
		name: 'utmMedium',
		type: 'string',
		default: '',
		description: 'In place of social',
	},
	{
		displayName: 'UTM Source',
		name: 'utmSource',
		type: 'string',
		default: '',
		description: 'In place of the network (instagram or facebook)',
	},
];

export const commentAutomationFields: INodeProperties[] = [
	// Create
	{
		displayName: 'Account Name or ID',
		name: 'automationAccountId',
		type: 'options',
		typeOptions: { loadOptionsMethod: 'getAutomationAccounts' },
		required: true,
		default: '',
		displayOptions: show(['create']),
		description:
			'The Instagram account or Facebook Page whose comments it answers. Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
	},
	{
		displayName: 'Name',
		name: 'automationName',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'Guide on the October reel',
		displayOptions: show(['create']),
		description: 'For people, up to 80 characters',
	},
	{
		displayName: 'Comments On',
		name: 'scope',
		type: 'options',
		options: [
			{
				name: 'Every Post',
				value: 'every',
				description: 'Every post of the account, new ones too',
			},
			{
				name: 'One Post on the Network',
				value: 'networkPost',
				description: 'A post already live, by its network post ID',
			},
			{
				name: 'One Rizamo Post',
				value: 'post',
				description: 'A Rizamo post, scheduled or live: it starts once the post is live',
			},
			{
				name: 'The Next Post',
				value: 'nextPost',
				description: "The account's next post, made in Rizamo or anywhere else",
			},
		],
		default: 'every',
		displayOptions: show(['create']),
	},
	{
		displayName: 'Post ID',
		name: 'postId',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'post_...',
		displayOptions: {
			show: { resource: ['commentAutomation'], operation: ['create'], scope: ['post'] },
		},
		description: 'The Rizamo post, with a target on the account',
	},
	{
		displayName: 'Network Post ID',
		name: 'networkPostId',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'npost_...',
		displayOptions: {
			show: { resource: ['commentAutomation'], operation: ['create'], scope: ['networkPost'] },
		},
		description: 'The post on the network, as Rizamo lists it',
	},
	{
		displayName: 'Keywords',
		name: 'keywords',
		type: 'string',
		default: '',
		placeholder: 'GUIDE, EU QUERO',
		displayOptions: show(['create']),
		description: 'Separated by commas: any of them triggers it. Empty: every comment.',
	},
	{
		displayName: 'Message',
		name: 'messageText',
		type: 'string',
		typeOptions: { rows: 3 },
		required: true,
		default: '',
		placeholder: 'Here is your guide, {{username}}!',
		displayOptions: show(['create']),
		description:
			'The private reply. With a link, up to 640 characters above the button. {{username}} becomes their Instagram username, or their name on Facebook.',
	},
	{
		displayName: 'Link',
		name: 'messageLink',
		type: 'string',
		default: '',
		placeholder: 'https://example.com/checkout',
		displayOptions: show(['create']),
		description:
			'Behind a button under the message, as a Rizamo link that counts its clicks. Empty: the text alone.',
	},
	{
		...keywordMatch,
		displayOptions: show(['create']),
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: show(['create']),
		options: sorted([
			{
				displayName: 'Answer Last 7 Days',
				name: 'answerRecent',
				type: 'boolean',
				default: false,
				description:
					'Whether to also answer matching comments from the last 7 days, the longest Meta takes a private reply. Not with The Next Post.',
			},
			...settingsOptions,
			{
				displayName: 'Status',
				name: 'status',
				type: 'options',
				options: [
					{ name: 'Active', value: 'active', description: 'Answers comments made from now on' },
					{ name: 'Paused', value: 'paused', description: 'Saved without answering' },
				],
				default: 'active',
			},
		]),
	},

	// Get, Update, Delete, Test, Get Runs
	{
		displayName: 'Automation ID',
		name: 'automationId',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'cauto_...',
		displayOptions: show(['get', 'update', 'delete', 'test', 'getRuns']),
	},

	// Update
	{
		displayName: 'Update Fields',
		name: 'updateFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: show(['update']),
		options: sorted([
			{
				displayName: 'Answer Last 7 Days',
				name: 'answerRecent',
				type: 'boolean',
				default: false,
				description:
					'Whether to also answer matching comments from the last 7 days, when resuming or when its keywords change',
			},
			{
				...keywordMatch,
			},
			{
				displayName: 'Keywords',
				name: 'keywords',
				type: 'string',
				default: '',
				placeholder: 'GUIDE, EU QUERO',
				description: 'Separated by commas: any of them triggers it',
			},
			{
				displayName: 'Link',
				name: 'messageLink',
				type: 'string',
				default: '',
				description: 'Behind a button under the message',
			},
			{
				displayName: 'Message',
				name: 'messageText',
				type: 'string',
				typeOptions: { rows: 3 },
				default: '',
				description: 'The private reply',
			},
			{
				displayName: 'Name',
				name: 'automationName',
				type: 'string',
				default: '',
			},
			{
				displayName: 'No Link',
				name: 'noLink',
				type: 'boolean',
				default: false,
				description: 'Whether to send the text alone, without a link',
			},
			...settingsOptions,
			{
				displayName: 'Status',
				name: 'status',
				type: 'options',
				options: [
					{ name: 'Active', value: 'active', description: 'Resume: answers comments from now on' },
					{ name: 'Paused', value: 'paused', description: 'Stop at once' },
				],
				default: 'active',
			},
		]),
	},

	// Test
	{
		displayName: 'Comment',
		name: 'testText',
		type: 'string',
		typeOptions: { rows: 2 },
		required: true,
		default: '',
		placeholder: 'EU QUERO!',
		displayOptions: show(['test']),
		description: 'A sample comment',
	},

	// Get Many, Get Runs
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: show(['getAll', 'getRuns']),
		description: 'Whether to return all results or only up to a given limit',
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1 },
		default: 50,
		displayOptions: {
			show: {
				resource: ['commentAutomation'],
				operation: ['getAll', 'getRuns'],
				returnAll: [false],
			},
		},
		description: 'Max number of results to return',
	},
	{
		displayName: 'Filters',
		name: 'filters',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: show(['getAll']),
		options: [
			{
				displayName: 'Account Name or ID',
				name: 'accountId',
				type: 'options',
				typeOptions: { loadOptionsMethod: 'getAutomationAccounts' },
				default: '',
				description:
					'Only this account\'s. Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
			},
			{
				displayName: 'Profile Name or ID',
				name: 'profileId',
				type: 'options',
				typeOptions: { loadOptionsMethod: 'getProfiles' },
				default: '',
				description:
					'Only this profile\'s. Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
			},
			{
				displayName: 'Status',
				name: 'status',
				type: 'options',
				options: [
					{ name: 'Active', value: 'active' },
					{ name: 'Paused', value: 'paused' },
				],
				default: 'active',
			},
		],
	},
	{
		displayName: 'Filters',
		name: 'runFilters',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: show(['getRuns']),
		options: [
			{
				displayName: 'Status',
				name: 'status',
				type: 'options',
				options: [
					{ name: 'Expired', value: 'expired' },
					{ name: 'Failed', value: 'failed' },
					{ name: 'Pending', value: 'pending' },
					{ name: 'Sent', value: 'sent' },
					{ name: 'Skipped', value: 'skipped' },
					{ name: 'Waiting', value: 'waiting' },
				],
				default: 'sent',
			},
		],
	},
];
