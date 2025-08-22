export default {
  async fetch(request) {
    return await vlessOverWSHandler(request);
  }
}

const config = {
  uuid: "1b0f23a2-9193-4b39-810c-eecb3382ab31", // твой UUID
  path: "/ws",   // WebSocket путь
};

async function vlessOverWSHandler(request) {
  const url = new URL(request.url);
  
  // Если путь не совпадает, отдаём 404
  if (url.pathname !== config.path) {
    return new Response("Not Found", { status: 404 });
  }

  // Заглушка-ответ (для проверки, что воркер работает)
  return new Response("VLESS worker is running ✅", {
    status: 200,
    headers: { "content-type": "text/plain" }
  });
}
