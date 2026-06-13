import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureMachinelearningservicesHyperdrive implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Machinelearningservices Hyperdrive',
                name: 'N8nDevAzureMachinelearningservicesHyperdrive',
                icon: { light: 'file:./azure-machinelearningservices-hyperdrive.png', dark: 'file:./azure-machinelearningservices-hyperdrive.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'HyperDrive REST API',
                defaults: { name: 'Azure Machinelearningservices Hyperdrive' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureMachinelearningservicesHyperdriveApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
