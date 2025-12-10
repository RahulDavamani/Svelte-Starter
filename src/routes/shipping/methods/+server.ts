const FUUFFY_TOKEN =
   'NDczMDQzNTAzNDRkMzczNTU5MzE2YzY5NjY3NDY5NmM0Zjc0NzQ3MjQ5NzE3Nzc1NGM2YzY5NGU0ZDQ5NDU3ODZhNmY0MzMyNjQ2ZTRkNTM0OTY4NzMzZDo2OWQ0MGE1ODYzYzRmOTJlOWNhMTA4NGRiNzhkYTZkMjg3YzNjZDMzMTFjZDBiNWFiNGUwNjM1MjEzY2MwZDk2';

export async function GET() {
   const params = new URLSearchParams({
      package_type: 'parcel',
      package_array: JSON.stringify([{ length: '30', width: '20', height: '15', act_weight: '2.0' }]),
      export_country: 'HONG KONG',
      country: 'USA',
   });

   const methods = await fetch(`https://api.fuuffy.com/order/getCourierShippingList?${params.toString()}`, {
      headers: { Authorization: `Bearer ${FUUFFY_TOKEN}` },
   }).then((res) => res.json());

   return Response.json(methods);
}
