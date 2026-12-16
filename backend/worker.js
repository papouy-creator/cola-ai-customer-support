
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    const headers = {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    };

    const json = (data, status = 200) =>
      new Response(JSON.stringify(data), { status, headers });

    if (request.method === "GET" && url.pathname === "/health") {
      return json({
        success: true,
        service: "COLA AI CUSTOMER SUPPORT",
        status: "online",
        version: "0.2.0"
      });
    }

    if (request.method === "GET" && url.pathname === "/") {
      return json({
        service: "COLA AI CUSTOMER SUPPORT",
        message: "Welcome to COLA AI API.",
        endpoints: [
          "/health",
          "/api/support/status",
          "/api/support/message"
        ]
      });
    }

    if (
      request.method === "GET" &&
      url.pathname === "/api/support/status"
    ) {
      return json({
        success: true,
        support: "available",
        ai: "not_connected",
        version: "0.2.0"
      });
    }

    if (
      request.method === "POST" &&
      url.pathname === "/api/support/message"
    ) {
      let body;

      try {
        body = await request.json();
      } catch {
        return json({
          success: false,
          error: "Invalid JSON."
        }, 400);
      }

      const message =
        typeof body.message === "string"
          ? body.message.trim()
          : "";

      const storeId =
        typeof body.store_id === "string"
          ? body.store_id.trim()
          : "";

      if (!message || !storeId) {
        return json({
          success: false,
          error: "store_id and message are required."
        }, 400);
      }

      if (message.length > 5000) {
        return json({
          success: false,
          error: "Message is too long."
        }, 400);
      }

      return json({
        success: true,
        received: true,
        store_id: storeId,
        message: message,
        ai_response: null,
        status: "waiting_for_ai_integration"
      }, 202);
    }

    return json({
      success: false,
      error: "Endpoint not found."
    }, 404);
  }
};
