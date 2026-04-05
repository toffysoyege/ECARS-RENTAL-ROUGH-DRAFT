export default {
	// This is your "Database"
	data: [
	  {
	    "VIN": "1NXBU4EE7TZ104822",
	    "Make": "Toyota",
	    "Model": "Corolla",
	    "Year": 2026,
	    "Interval": "5,000 miles",
	    "Last_Service_Date": "12/15/2025",
	    "Last_Service_Notes": "First inspection; tire rotation; fluids topped.",
	    "Next_Service_Date": "06/15/2026",
	    "Class": "Economy"
	  },
	  {
	    "VIN": "1HGCP2F52TA093115",
	    "Make": "Honda",
	    "Model": "Civic",
	    "Year": 2026,
	    "Interval": "7,500 miles",
	    "Last_Service_Date": "01/10/2026",
	    "Last_Service_Notes": "Oil change; multi-point safety inspection.",
	    "Next_Service_Date": "07/10/2026",
	    "Class": "Economy"
	  },
	  {
	    "VIN": "5NPDH4AE9TH228491",
	    "Make": "Hyundai",
	    "Model": "Elantra",
	    "Year": 2026,
	    "Interval": "7,500 miles",
	    "Last_Service_Date": "01/22/2026",
	    "Last_Service_Notes": "Synthetic oil service; recall check (none).",
	    "Next_Service_Date": "07/22/2026",
	    "Class": "Economy"
	  },
	  {
	    "VIN": "4T1B11AK4TU309582",
	    "Make": "Toyota",
	    "Model": "Camry",
	    "Year": 2026,
	    "Interval": "10,000 miles",
	    "Last_Service_Date": "11/05/2025",
	    "Last_Service_Notes": "10k mile service; full synthetic oil change.",
	    "Next_Service_Date": "05/05/2026",
	    "Class": "Midsize"
	  },
	  {
	    "VIN": "1HGCR2F81TA011943",
	    "Make": "Honda",
	    "Model": "Accord",
	    "Year": 2026,
	    "Interval": "7,500 miles",
	    "Last_Service_Date": "01/05/2026",
	    "Last_Service_Notes": "Tire rotation; brake pad depth check.",
	    "Next_Service_Date": "07/05/2026",
	    "Class": "Midsize"
	  },
	  {
	    "VIN": "1N4AL3AP6TN440283",
	    "Make": "Nissan",
	    "Model": "Altima",
	    "Year": 2026,
	    "Interval": "5,000 miles",
	    "Last_Service_Date": "12/28/2025",
	    "Last_Service_Notes": "5k service; air filter housing cleaned.",
	    "Next_Service_Date": "06/28/2026",
	    "Class": "Midsize"
	  },
	  {
	    "VIN": "2T3W1RFV8TC184729",
	    "Make": "Toyota",
	    "Model": "RAV4",
	    "Year": 2026,
	    "Interval": "10,000 miles",
	    "Last_Service_Date": "11/18/2025",
	    "Last_Service_Notes": "Oil/filter; AWD system visual inspection.",
	    "Next_Service_Date": "05/18/2026",
	    "Class": "SUV"
	  },
	  {
	    "VIN": "5J8YR1H53TL022938",
	    "Make": "Honda",
	    "Model": "CR-V",
	    "Year": 2026,
	    "Interval": "7,500 miles",
	    "Last_Service_Date": "01/14/2026",
	    "Last_Service_Notes": "Maintenance Minder code 'A1' cleared.",
	    "Next_Service_Date": "07/14/2026",
	    "Class": "SUV"
	  },
	  {
	    "VIN": "JF1SKAHC4TH592011",
	    "Make": "Subaru",
	    "Model": "Forester",
	    "Year": 2026,
	    "Interval": "6,000 miles",
	    "Last_Service_Date": "02/01/2026",
	    "Last_Service_Notes": "EyeSight sensor check; tire rotation.",
	    "Next_Service_Date": "08/01/2026",
	    "Class": "SUV"
	  },
	  {
	    "VIN": "JM3KF2BT7T0773821",
	    "Make": "Mazda",
	    "Model": "CX-5",
	    "Year": 2026,
	    "Interval": "7,500 miles",
	    "Last_Service_Date": "01/30/2026",
	    "Last_Service_Notes": "Brake fluid level check; oil replacement.",
	    "Next_Service_Date": "07/30/2026",
	    "Class": "SUV"
	  }
	],
	
	checkMaintenanceStatus: () => {
        // This looks at exactly what is shown in your List widget right now
        return List.currentItemsView.map(item => {
            const nextService = moment(item.Next_Service_Date, "MM/DD/YYYY");
            const today = moment();
            
            // Returns "Yes" if today is the date or past it, otherwise "No"
            return today.isSameOrAfter(nextService, 'day') ? "Yes" : "No";
        });
    },
	
	// This is your "Query" that you can call from anywhere
	getVehicles: () => {
		return this.data;
	}
	

}