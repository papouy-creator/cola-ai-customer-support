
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
        version: "0.4.0"
      });
    }

    if (request.method === "GET" && url.pathname === "/") {
      return json({
        service: "COLA AI CUSTOMER SUPPORT",
        version: "0.4.0",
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
        version: "0.4.0"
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

      if (message.length > 5000 || storeId.length > 100) {
        return json({
          success: false,
          error: "Input is too long."
        }, 400);
      }

      if (!env.AI) {
        return json({
          success: false,
          error: "AI binding is missing."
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
                  "You are COLA AI CUSTOMER SUPPORT, a professional e-commerce customer service assistant. Reply in the same language as the customer. Be polite, clear and concise. Never invent product prices, stock, delivery dates or order information. Ask for clarification when information is missing. Never request passwords or full payment card details."
              },
              {
                role: "user",
                content: message
              }
            ],
            max_tokens: 300,
            temperature: 0.3,
            chat_template_kwargs: {
              enable_thinking: false
            }
          }
        );

        const answer =
          result?.response ||
          result?.choices?.[0]?.message?.content ||
          "";

        if (
          typeof answer !== "string" ||
          !answer.trim()
        ) {
          return json({
            success: false,
            error: "The AI returned an empty response.",
            status: "empty_ai_response"
          }, 502);
        }

        return json({
          success: true,
          received: true,
          store_id: storeId,
          ai_response: answer.trim(),
          status: "answered_by_ai",
          model: "@cf/google/gemma-4-26b-a4b-it"
        });

      } catch (error) {
        return json({
          success: false,
          error: "AI request failed.",
          details: String(
            error?.message || error
          ).slice(0, 500),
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
