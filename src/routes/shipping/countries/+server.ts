const FUUFFY_TOKEN =
   'NDczMDQzNTAzNDRkMzczNTU5MzE2YzY5NjY3NDY5NmM0Zjc0NzQ3MjQ5NzE3Nzc1NGM2YzY5NGU0ZDQ5NDU3ODZhNmY0MzMyNjQ2ZTRkNTM0OTY4NzMzZDo2OWQ0MGE1ODYzYzRmOTJlOWNhMTA4NGRiNzhkYTZkMjg3YzNjZDMzMTFjZDBiNWFiNGUwNjM1MjEzY2MwZDk2';

export async function GET() {
   const data = await fetch('https://api.fuuffy.com/country/getCountryOptionList', {
      headers: { Authorization: `Bearer ${FUUFFY_TOKEN}` },
   }).then((res) => res.json());
   const countries = data.country_list.map((c: { country: string }) => c.country);
   return Response.json(countries);
}
