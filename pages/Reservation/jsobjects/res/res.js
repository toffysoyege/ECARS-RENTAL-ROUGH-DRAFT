export default {
	data: [
		{
			"Pickup_Time": "2026-02-16T08:30:00",
			"Check_In": "Pending",
			"Name": "Marcus Thorne",
			"Phone": "555-010-2492",
			"Email": "m.thorne@example.com",
			"Comment": "CUSTOMER PAY",
			"Car_Class": "Full Size SUV",
			"Car_Preference": "Chevy Tahoe",
			"Rental_Type": "Insurance",
			"Address": "123 Lovely Road"
		},
		{
			"Pickup_Time": "2026-02-16T10:15:00",
			"Check_In": "Completed",
			"Name": "Sarah Jenkins",
			"Phone": "555-034-8810",
			"Email": "sjenks88@outlook.com",
			"Comment": "CARP",
			"Car_Class": "Economy",
			"Car_Preference": "Toyota Corolla",
			"Rental_Type": "Retail",
			"Address": "1000 2nd Ave NE"
		},
		{
			"Pickup_Time": "2026-02-16T11:45:00",
			"Check_In": "In Progress",
			"Name": "Robert Chen",
			"Phone": "555-012-7734",
			"Email": "rchen.tech@gmail.com",
			"Comment": "LVM",
			"Car_Class": "Luxury",
			"Car_Preference": "BMW 5 Series",
			"Rental_Type": "Corporate",
			"Address": "546 Applebee Cres"
		},
		{
			"Pickup_Time": "2026-02-17T09:00:00",
			"Check_In": "Pending",
			"Name": "Elena Rodriguez",
			"Phone": "555-098-1122",
			"Email": "elena.rod@example.net",
			"Comment": "CUSTOMER PAY",
			"Car_Class": "Compact",
			"Car_Preference": "Nissan Versa",
			"Rental_Type": "Retail",
			"Address": "45C-304 Saint-Peter Road"
		},
		{
			"Pickup_Time": "2026-02-17T13:30:00",
			"Check_In": "Pending",
			"Name": "David Smith",
			"Phone": "555-044-5566",
			"Email": "dsmith_builder@yahoo.com",
			"Comment": "CARP",
			"Car_Class": "Pickup Truck",
			"Car_Preference": "Ford F-150",
			"Rental_Type": "Service Loaner",
			"Address": "232 Middle Street East"
		},
		{
			"Pickup_Time": "2026-02-18T08:00:00",
			"Check_In": "Completed",
			"Name": "Linda Wu",
			"Phone": "555-077-3344",
			"Email": "lwu.design@example.com",
			"Comment": "LVM",
			"Car_Class": "Midsize",
			"Car_Preference": "Hyundai Elantra",
			"Rental_Type": "Insurance",
			"Address": "32 Viking Ave"
		},
		{
			"Pickup_Time": "2026-02-18T15:00:00",
			"Check_In": "Pending",
			"Name": "Kevin O'Brian",
			"Phone": "555-011-9988",
			"Email": "kobrian@service.com",
			"Comment": "CUSTOMER PAY",
			"Car_Class": "Standard SUV",
			"Car_Preference": "Jeep Grand Cherokee",
			"Rental_Type": "Corporate",
			"Address": "1234 67th street"
		},
		{
			"Pickup_Time": "2026-02-19T10:00:00",
			"Check_In": "Pending",
			"Name": "Amanda Glyn",
			"Phone": "555-066-2211",
			"Email": "aglyn_trips@outlook.com",
			"Comment": "CARP",
			"Car_Class": "Minivan",
			"Car_Preference": "Chrysler Pacifica",
			"Rental_Type": "Retail",
			"Address": "1090 parkway dr"
		}
	],
	
		// This is your "Query" that you can call from anywhere
	getRes: () => {
		return this.data;
	}
	
}