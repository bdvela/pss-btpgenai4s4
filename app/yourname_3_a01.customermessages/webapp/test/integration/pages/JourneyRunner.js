sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"yourname3a01/customermessages/test/integration/pages/CustomerMessageList",
	"yourname3a01/customermessages/test/integration/pages/CustomerMessageObjectPage"
], function (JourneyRunner, CustomerMessageList, CustomerMessageObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('yourname3a01/customermessages') + '/test/flpSandbox.html#yourname3a01customermessages-tile',
        pages: {
			onTheCustomerMessageList: CustomerMessageList,
			onTheCustomerMessageObjectPage: CustomerMessageObjectPage
        },
        async: true
    });

    return runner;
});

