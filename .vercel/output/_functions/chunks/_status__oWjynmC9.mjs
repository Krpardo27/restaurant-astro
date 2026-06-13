const GET = async ({ params, request }) => {
  const data = new URL(request.url);
  const perPage = data.searchParams.get("per_page") || 100;
  const url = `${undefined                        }/wp-json/restaurant/v1/api/filter-orders?status=${params.status}&per_page=${perPage}`;
  const res = await fetch(url);
  const json = await res.json();
  return new Response(JSON.stringify(json));
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
