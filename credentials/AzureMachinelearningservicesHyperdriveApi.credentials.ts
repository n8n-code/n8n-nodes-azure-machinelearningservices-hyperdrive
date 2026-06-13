import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureMachinelearningservicesHyperdriveApi implements ICredentialType {
        name = 'N8nDevAzureMachinelearningservicesHyperdriveApi';

        displayName = 'Azure Machinelearningservices Hyperdrive API';

        icon: Icon = { light: 'file:../nodes/AzureMachinelearningservicesHyperdrive/azure-machinelearningservices-hyperdrive.png', dark: 'file:../nodes/AzureMachinelearningservicesHyperdrive/azure-machinelearningservices-hyperdrive.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Machinelearningservices Hyperdrive API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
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


}
