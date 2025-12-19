using { ServiceOrders } from './external/ServiceOrders.cds';

using { yourname_3_a01 as my } from '../db/schema.cds';

@path : '/service/yourname_3_a01'
service yourname_3_a01Srv
{
    @odata.draft.enabled
    entity CustomerMessage as
        projection on my.CustomerMessage;

    @cds.redirection.target
    entity A_ServiceOrder as
        projection on ServiceOrders.A_ServiceOrder
        {
            ServiceOrder,
            ServiceOrderDescription
        };
}

annotate yourname_3_a01Srv with @requires :
[
    'authenticated-user'
];
