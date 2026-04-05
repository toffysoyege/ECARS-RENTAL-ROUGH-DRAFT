export default {
	data: [
		{
			"Pickup_Time": "2026-03-01T08:30:00", // Updated to today's date for testing
			"Check_In": "Pending",
			"Name": "Marcus Thorne",
			"Phone": "555-010-2492",
			"Email": "m.thorne@example.com",
			"Comment": "CUSTOMER PAY",
			"Car_Class": "Full Size SUV",
			"Car_Preference": "Chevy Tahoe",
			"Rental_Type": "Insurance",
		},
		{
			"Pickup_Time": "2026-03-01T10:15:00",
			"Check_In": "Completed",
			"Name": "Sarah Jenkins",
			"Phone": "555-034-8810",
			"Email": "sjenks88@outlook.com",
			"Comment": "CARP",
			"Car_Class": "Economy",
			"Car_Preference": "Toyota Corolla",
			"Rental_Type": "Retail"
		},
		{
			"Pickup_Time": "2026-03-02T11:45:00", // Tomorrow
			"Check_In": "In Progress",
			"Name": "Robert Chen",
			"Phone": "555-012-7734",
			"Email": "rchen.tech@gmail.com",
			"Comment": "LVM",
			"Car_Class": "Luxury",
			"Car_Preference": "BMW 5 Series",
			"Rental_Type": "Corporate"
		}
		// ... add the rest of your JSON items here
	],

	getReservations: async () => {
		const reservations = this.data;
		const status = sel_status.selectedOptionValue; // Your status dropdown
		const selectedDate = dat_date.formattedDate; // Your date picker

		let filtered = reservations;

		// 1. Filter by Status (Pending, Completed, etc.)
		if (status && status.length > 0) {
			filtered = filtered.filter(r => r.Check_In === status);
		}

		// 2. Filter by Date
		if (selectedDate) {
			filtered = filtered.filter(r => 
				moment(r.Pickup_Time).format("YYYY-MM-DD") === moment(selectedDate).format("YYYY-MM-DD")
			);
		}

		// 3. Map the data for your List/Table display
		const res = filtered.map(r => {
			return {
				Name: r.Name,
				Phone: r.Phone,
				Email: r.Email,
				Time: moment(r.Pickup_Time).format("hh:mm a"),
				FullDate: moment(r.Pickup_Time).format("DD-MM-YYYY"),
				Status: r.Check_In,
				Class: r.Car_Class,
				Vehicle: r.Car_Preference,
				Type: r.Rental_Type,
				Note: r.Comment,
				// Logic to check if maintenance/service is due
				IsLate: moment().isAfter(moment(r.Pickup_Time)) && r.Check_In !== "Completed" ? "Yes" : "No"
			}
		});

		// Store it globally so other pages can see "today's filtered view"
		storeValue('currentReservations', res);
		return res;
	}
}