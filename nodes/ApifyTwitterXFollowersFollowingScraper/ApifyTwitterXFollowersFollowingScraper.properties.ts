import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';

function getFixedCollectionParam(
	context: IExecuteFunctions,
	paramName: string,
	itemIndex: number,
	optionName: string,
	transformType: 'passthrough' | 'mapValues',
): Record<string, any> {
	const param = context.getNodeParameter(paramName, itemIndex, {}) as { [key: string]: any[] };
	if (!param?.[optionName]?.length) return {};

	let result = param[optionName];
	if (transformType === 'mapValues') {
		result = result.map((item: any) => item.value).filter((value: any) => value !== '');
	}
	return result.length ? { [paramName]: result } : {};
}

function getOptionalParam(context: IExecuteFunctions, paramName: string, itemIndex: number): Record<string, any> {
	const value = context.getNodeParameter(paramName, itemIndex);
	return value !== undefined && value !== null && value !== '' ? { [paramName]: value } : {};
}

function getOptionalNumberParam(context: IExecuteFunctions, paramName: string, itemIndex: number): Record<string, any> {
	const value = context.getNodeParameter(paramName, itemIndex);
	return typeof value === 'number' && value !== 0 ? { [paramName]: value } : {};
}

export function buildActorInput(context: IExecuteFunctions, itemIndex: number): Record<string, any> {
	return {
		// Profile URLs (startUrls)
		...getFixedCollectionParam(context, 'startUrls', itemIndex, 'values', 'mapValues'),
		// Usernames (usernames)
		...getFixedCollectionParam(context, 'usernames', itemIndex, 'values', 'mapValues'),
		// User IDs (userIds)
		...getFixedCollectionParam(context, 'userIds', itemIndex, 'values', 'mapValues'),
		// Get followers (getFollowers)
		getFollowers: context.getNodeParameter('getFollowers', itemIndex),
		// Get following (getFollowing)
		getFollowing: context.getNodeParameter('getFollowing', itemIndex),
		// Max users per list (maxItems)
		maxItems: context.getNodeParameter('maxItems', itemIndex),
		// Minimum followers (minFollowers)
		...getOptionalNumberParam(context, 'minFollowers', itemIndex),
		// Maximum followers (maxFollowers)
		...getOptionalNumberParam(context, 'maxFollowers', itemIndex),
		// Only verified (onlyVerified)
		onlyVerified: context.getNodeParameter('onlyVerified', itemIndex),
		// Only with email in bio (onlyWithEmail)
		onlyWithEmail: context.getNodeParameter('onlyWithEmail', itemIndex),
		// Only with website (onlyWithWebsite)
		onlyWithWebsite: context.getNodeParameter('onlyWithWebsite', itemIndex),
		// Max profiles checked per list (maxScanned)
		...getOptionalNumberParam(context, 'maxScanned', itemIndex),
		// Custom map function (customMapFunction)
		...getOptionalParam(context, 'customMapFunction', itemIndex),
	};
}

const authenticationProperties: INodeProperties[] = [
	{
		displayName: 'Authentication',
		name: 'authentication',
		type: 'options',
		options: [
			{
				name: 'API Key',
				value: 'apifyApi',
			},
			{
				name: 'OAuth2',
				value: 'apifyOAuth2Api',
			},
		],
		default: 'apifyApi',
		description: 'Choose which authentication method to use',
	},
];

export const actorProperties: INodeProperties[] = [
  {
    "displayName": "Profile URLs",
    "name": "startUrls",
    "description": "Profile URLs, for example https://x.com/apify. URLs such as https://x.com/apify/followers or /following work too.",
    "required": false,
    "default": {},
    "type": "fixedCollection",
    "typeOptions": {
      "multipleValues": true
    },
    "options": [
      {
        "name": "values",
        "displayName": "Values",
        "values": [
          {
            "displayName": "Value",
            "name": "value",
            "type": "string",
            "default": "",
            "placeholder": "https://x.com/apify"
          }
        ]
      }
    ]
  },
  {
    "displayName": "Usernames",
    "name": "usernames",
    "description": "Twitter/X usernames, with or without @. You can combine them with user IDs and profile URLs.",
    "required": false,
    "default": {},
    "type": "fixedCollection",
    "typeOptions": {
      "multipleValues": true
    },
    "options": [
      {
        "name": "values",
        "displayName": "Values",
        "values": [
          {
            "displayName": "Value",
            "name": "value",
            "type": "string",
            "default": "",
            "placeholder": "elonmusk"
          }
        ]
      }
    ]
  },
  {
    "displayName": "User IDs",
    "name": "userIds",
    "description": "Twitter/X numeric user IDs. You can combine them with usernames and profile URLs.",
    "required": false,
    "default": {},
    "type": "fixedCollection",
    "typeOptions": {
      "multipleValues": true
    },
    "options": [
      {
        "name": "values",
        "displayName": "Values",
        "values": [
          {
            "displayName": "Value",
            "name": "value",
            "type": "string",
            "default": ""
          }
        ]
      }
    ]
  },
  {
    "displayName": "Get followers",
    "name": "getFollowers",
    "description": "Scrape the accounts that follow each user.",
    "required": false,
    "default": true,
    "type": "boolean"
  },
  {
    "displayName": "Get following",
    "name": "getFollowing",
    "description": "Scrape the accounts each user follows.",
    "required": false,
    "default": false,
    "type": "boolean"
  },
  {
    "displayName": "Max users per list",
    "name": "maxItems",
    "description": "Maximum number of followers (and of following) to deliver for each user.",
    "required": false,
    "default": 100,
    "type": "number",
    "typeOptions": {
      "minValue": 0
    }
  },
  {
    "displayName": "Minimum followers",
    "name": "minFollowers",
    "description": "Only deliver users with at least this many followers.",
    "required": false,
    "default": 0,
    "type": "number",
    "typeOptions": {
      "minValue": 0
    }
  },
  {
    "displayName": "Maximum followers",
    "name": "maxFollowers",
    "description": "Only deliver users with at most this many followers.",
    "required": false,
    "default": 0,
    "type": "number",
    "typeOptions": {
      "minValue": 0
    }
  },
  {
    "displayName": "Only verified",
    "name": "onlyVerified",
    "description": "Only deliver verified users (legacy verified or blue verified).",
    "required": false,
    "default": false,
    "type": "boolean"
  },
  {
    "displayName": "Only with email in bio",
    "name": "onlyWithEmail",
    "description": "Only deliver users who have an email address in their bio.",
    "required": false,
    "default": false,
    "type": "boolean"
  },
  {
    "displayName": "Only with website",
    "name": "onlyWithWebsite",
    "description": "Only deliver users who have a website in their profile.",
    "required": false,
    "default": false,
    "type": "boolean"
  },
  {
    "displayName": "Max profiles checked per list",
    "name": "maxScanned",
    "description": "When filters are on, the Actor stops a list after checking this many profiles, even if fewer than Max users matched. Default: Max users per list x 5.",
    "required": false,
    "default": 0,
    "type": "number",
    "typeOptions": {
      "minValue": 0
    }
  },
  {
    "displayName": "Custom map function",
    "name": "customMapFunction",
    "description": "Function that takes each result object as argument and returns the object to save. It runs in an isolated process with plain JavaScript only (no modules, timers, Buffer or import). See the README for the available globals. It is not intended for filtering: if it returns nothing or fails, the original object is saved.",
    "required": false,
    "default": "",
    "placeholder": "(object) => { return {...object} }",
    "type": "string",
    "typeOptions": {
      "rows": 5
    }
  }
];

export const properties: INodeProperties[] = [...actorProperties, ...authenticationProperties];
