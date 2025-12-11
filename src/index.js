// "npm run dev" to start Server
// example = domain?lng=22.3123&lat=12.41222&rad=3

export default {
	async fetch(request, env, ctx) {
		const api_key = env.TANKERKOENIG_API_KEY;

		const url = new URL(request.url);
		const lat = url.searchParams.get('lat');
		const lng = url.searchParams.get('lng');
		const rad = url.searchParams.get('rad') || 2.5;

		if (!lat || !lng) {
			return new Response(JSON.stringify({ error: 'lat and lng are required' }), {
				status: 400,
				headers: {
					'Content-Type': 'application/json;charset=utf-8',
					'Access-Control-Allow-Origin': '*',
				},
			});
		}

		try {
			let apiURL = `https://creativecommons.tankerkoenig.de/json/list.php?lat=${lat}&lng=${lng}&rad=${rad}&sort=dist&type=all&apikey=${api_key}`;

			const respone = await fetch(apiURL);
			const data = await respone.json();
			const stationsData = data.stations;

			return new Response(JSON.stringify(stationsData), {
				headers: {
					'Content-Type': 'application/json;charset=utf-8',
					'Access-Control-Allow-Origin': '*',
				},
			});
		} catch (error) {
			return new Response(JSON.stringify({ error: error.message || 'Unknown error' }), {
				status: 500,
				headers: {
					'Content-Type': 'application/json;charset=utf-8',
					'Access-Control-Allow-Origin': '*',
				},
			});
		}
	},
};
