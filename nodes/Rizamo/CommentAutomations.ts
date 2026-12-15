import type { IDataObject, IExecuteFunctions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';

import {
	idempotencyKey,
	rizamoRequest,
	rizamoRequestAllItems,
	splitList,
} from './GenericFunctions';

const id = (value: unknown) => encodeURIComponent(String(value).trim());

const given = (value: unknown) => value !== undefined && value !== null && value !== '';

/**
 * The settings Create and Update share, as the API takes them (POST and PATCH /comment-automations). An update sends
 * only what the user added; parts the API takes whole (the follow gate, the link reminder) are completed from `current`.
 */
function settings(
	this: IExecuteFunctions,
	i: number,
	fields: IDataObject,
	current?: IDataObject,
): IDataObject {
	const body: IDataObject = {};
	if (given(fields.automationName)) body.name = fields.automationName;
	if (fields.keywords !== undefined) body.keywords = splitList(fields.keywords);
	if (given(fields.match)) body.match = fields.match;
	if (fields.exclude !== undefined) body.exclude = splitList(fields.exclude);
	if (Array.isArray(fields.publicReplies)) {
		body.publicReplies = fields.publicReplies.map((reply) => String(reply).trim()).filter(Boolean);
	}
	for (const key of ['markDone', 'oncePerPerson', 'directMessages', 'answerRecent']) {
		if (typeof fields[key] === 'boolean') body[key] = fields[key];
	}
	if (given(fields.status)) body.status = fields.status;

	const gate = (current?.followGate ?? null) as IDataObject | null;
	if (given(fields.followGateAsk) || given(fields.followGateReminder)) {
		const ask = given(fields.followGateAsk) ? fields.followGateAsk : gate?.ask;
		const reminder = given(fields.followGateReminder) ? fields.followGateReminder : gate?.reminder;
		if (!given(ask) || !given(reminder)) {
			throw new NodeOperationError(
				this.getNode(),
				'A follow gate needs both Follow Gate Ask and Follow Gate Reminder',
				{
					itemIndex: i,
				},
			);
		}
		body.followGate = { ask, reminder };
	}

	if (given(fields.tapFirst)) body.tapFirst = { text: fields.tapFirst };

	const reminder = (current?.linkReminder ?? null) as IDataObject | null;
	if (given(fields.linkReminder) || (current && given(fields.linkReminderHours))) {
		const text = given(fields.linkReminder) ? fields.linkReminder : reminder?.text;
		if (!given(text)) {
			throw new NodeOperationError(
				this.getNode(),
				'Set Link Reminder: the automation has no reminder to change',
				{
					itemIndex: i,
				},
			);
		}
		body.linkReminder = {
			text,
			...(given(fields.linkReminderHours) ? { hours: fields.linkReminderHours } : {}),
		};
	}

	if (fields.noUtm === true) {
		body.utm = null;
	} else {
		const utm: IDataObject = {};
		for (const [field, key] of [
			['utmSource', 'source'],
			['utmMedium', 'medium'],
			['utmCampaign', 'campaign'],
		]) {
			if (given(fields[field])) utm[key] = fields[field];
		}
		if (Object.keys(utm).length) body.utm = utm;
	}
	return body;
}

async function create(this: IExecuteFunctions, i: number): Promise<IDataObject> {
	const additional = this.getNodeParameter('additionalFields', i, {}) as IDataObject;
	const fields: IDataObject = {
		...additional,
		automationName: this.getNodeParameter('automationName', i),
		keywords: this.getNodeParameter('keywords', i, ''),
		match: this.getNodeParameter('match', i, 'word'),
	};
	const link = String(this.getNodeParameter('messageLink', i, '')).trim();
	const body: IDataObject = {
		accountId: this.getNodeParameter('automationAccountId', i),
		...settings.call(this, i, fields),
		message: {
			text: this.getNodeParameter('messageText', i),
			link: link || null,
			...(given(additional.button) ? { button: additional.button } : {}),
		},
	};
	const scope = this.getNodeParameter('scope', i) as string;
	if (scope === 'post') body.postId = String(this.getNodeParameter('postId', i)).trim();
	else if (scope === 'networkPost')
		body.networkPostId = String(this.getNodeParameter('networkPostId', i)).trim();
	else if (scope === 'nextPost') body.nextPost = true;

	return (await rizamoRequest.call(
		this,
		'POST',
		'/comment-automations',
		body,
		undefined,
		idempotencyKey.call(this, i, 'automation', body),
	)) as IDataObject;
}

async function update(this: IExecuteFunctions, i: number, path: string): Promise<IDataObject> {
	const fields = this.getNodeParameter('updateFields', i, {}) as IDataObject;
	if (!Object.keys(fields).length) {
		throw new NodeOperationError(this.getNode(), 'Add at least one field to update', {
			itemIndex: i,
		});
	}
	// The message, the follow gate and the link reminder go whole: what is not changed comes from the automation.
	const needsCurrent = [
		'messageText',
		'messageLink',
		'noLink',
		'button',
		'followGateAsk',
		'followGateReminder',
		'linkReminder',
		'linkReminderHours',
	].some((key) => fields[key] !== undefined);
	const current = needsCurrent
		? ((await rizamoRequest.call(this, 'GET', path)) as IDataObject)
		: undefined;
	const body = settings.call(this, i, fields, current);

	if (
		current &&
		['messageText', 'messageLink', 'noLink', 'button'].some((key) => fields[key] !== undefined)
	) {
		const message = current.message as IDataObject;
		const link =
			fields.noLink === true ? null : given(fields.messageLink) ? fields.messageLink : message.link;
		body.message = {
			text: given(fields.messageText) ? fields.messageText : message.text,
			link,
			...(given(fields.button) ? { button: fields.button } : {}),
		};
	}
	return (await rizamoRequest.call(this, 'PATCH', path, body)) as IDataObject;
}

/** One operation of the Comment Automation resource. */
export async function commentAutomation(
	this: IExecuteFunctions,
	operation: string,
	i: number,
): Promise<IDataObject | IDataObject[]> {
	if (operation === 'create') return await create.call(this, i);
	if (operation === 'getAll') {
		const filters = this.getNodeParameter('filters', i, {}) as IDataObject;
		const returnAll = this.getNodeParameter('returnAll', i) as boolean;
		const limit = returnAll ? undefined : (this.getNodeParameter('limit', i) as number);
		return await rizamoRequestAllItems.call(
			this,
			'/comment-automations',
			{ ...filters, limit: Math.min(limit ?? 100, 100) },
			limit,
		);
	}

	const path = `/comment-automations/${id(this.getNodeParameter('automationId', i))}`;
	if (operation === 'get') return (await rizamoRequest.call(this, 'GET', path)) as IDataObject;
	if (operation === 'update') return await update.call(this, i, path);
	if (operation === 'delete')
		return (await rizamoRequest.call(this, 'DELETE', path)) as IDataObject;
	if (operation === 'test') {
		return (await rizamoRequest.call(this, 'POST', `${path}/test`, {
			text: this.getNodeParameter('testText', i),
		})) as IDataObject;
	}
	if (operation === 'getRuns') {
		const filters = this.getNodeParameter('runFilters', i, {}) as IDataObject;
		const returnAll = this.getNodeParameter('returnAll', i) as boolean;
		const limit = returnAll ? undefined : (this.getNodeParameter('limit', i) as number);
		return await rizamoRequestAllItems.call(
			this,
			`${path}/runs`,
			{ ...filters, limit: Math.min(limit ?? 100, 100) },
			limit,
		);
	}
	throw new NodeOperationError(this.getNode(), `Unknown operation "${operation}"`, {
		itemIndex: i,
	});
}
