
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
        version: "0.3.0"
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
        ai: env.AI ? "connected" : "not_connected",
        version: "0.3.0"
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

      if (!env.AI) {
        return json({
          success: false,
          error: "AI binding is not configured."
        }, 503);
      }

      try {
        const result = await env.AI.run(
          "@cf/google/gemma-4-26b-a4b-it",
          {
            messages: [
              {
                role: "system",
                content:
                  "You are COLA AI CUSTOMER SUPPORT, a professional and friendly e-commerce customer service assistant. Reply in the same language as the customer. Give clear, concise and helpful answers. Never invent prices, stock availability, delivery dates or order information. If information is missing, ask the customer for clarification. Never ask for passwords or full payment card details."
              },
              {
                role: "user",
                content: message
              }
            ],
            max_tokens: 300,
            temperature: 0.3
          }
        );

        const aiResponse =
          result?.response ||
          result?.choices?.[0]?.message?.content ||
          "";

        if (!aiResponse) {
          throw new Error("Empty AI response.");
        }

        return json({
          success: true,
          received: true,
          store_id: storeId,
          ai_response: aiResponse,
          status: "answered_by_ai",
          model: "@cf/google/gemma-4-26b-a4b-it"
        }, 200);

      } catch (error) {
        return json({
          success: false,
          error: "AI response failed.",
          status: "ai_error"
        }, 502);
      }
    }

    return json({
      success: false,
      error: "Endpoint not found."
    }, 404);
  }
};
