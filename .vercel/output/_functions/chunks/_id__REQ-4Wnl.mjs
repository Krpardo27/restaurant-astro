const GET = async ({ params }) => {
  const url = `${undefined                       }/restaurant_products/${params.id}`;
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
