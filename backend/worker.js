
const MODEL = "@cf/google/gemma-4-26b-a4b-it";

const html = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#10172a">
<title>COLA AI CUSTOMER SUPPORT</title>
<style>
*{box-sizing:border-box}
body{margin:0;font-family:Arial,sans-serif;background:#f4f6fb;color:#172033}
header{background:#10172a;color:white;padding:20px 6%;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px}
.logo{font-size:21px;font-weight:800;letter-spacing:.5px}
.logo span{color:#8b83ff}
header a{color:white;text-decoration:none;font-size:14px}
.hero{padding:65px 6% 45px;background:linear-gradient(130deg,#10172a,#29265c);color:white}
.hero h1{font-size:clamp(32px,5vw,55px);max-width:720px;margin:0 0 18px}
.hero p{font-size:18px;line-height:1.6;color:#d7dcf0;max-width:650px}
.tag{color:#aaa5ff;font-weight:bold;font-size:13px;letter-spacing:2px}
main{max-width:1100px;margin:35px auto;padding:0 18px}
.layout{display:grid;grid-template-columns:1fr 1.15fr;gap:24px}
.panel{background:white;padding:27px;border-radius:18px;box-shadow:0 8px 30px #1823440d}
h2{margin-top:0}
.features{line-height:2.1;color:#536078;padding-left:20px}
.chat{display:flex;flex-direction:column;min-height:420px}
.messages{flex:1;min-height:220px;max-height:340px;overflow:auto;padding:12px;background:#f5f6fb;border-radius:12px;margin-bottom:15px}
.msg{padding:12px 14px;border-radius:12px;margin:9px 0;max-width:90%;white-space:pre-wrap;line-height:1.5}
.bot{background:#e9e8ff;color:#25204e}
.user{background:#24245c;color:white;margin-left:auto}
form{display:flex;gap:8px}
input{min-width:0;flex:1;padding:14px;border:1px solid #dce1ed;border-radius:10px;font-size:15px}
button{border:0;background:#635bdb;color:white;padding:14px 18px;border-radius:10px;font-weight:bold;cursor:pointer}
button:disabled{opacity:.5}
.status{font-size:12px;color:#68738a;margin-top:12px}
footer{text-align:center;padding:30px;color:#788197;font-size:13px}
@media(max-width:700px){.layout{grid-template-columns:1fr}.hero{padding:45px 6%}.panel{padding:20px}header{padding:17px 5%}}
</style>
</head>
<body>
<header>
  <div class="logo">COLA <span>AI</span></div>
  <a href="#demo">Tester l'assistant</a>
</header>
<section class="hero">
  <div class="tag">ASSISTANCE CLIENT INTELLIGENTE</div>
  <h1>Un meilleur service client grâce à l'intelligence artificielle.</h1>
  <p>Répondez plus rapidement aux questions de vos clients avec COLA AI CUSTOMER SUPPORT. Une solution conçue pour accompagner les boutiques en ligne.</p>
</section>
<main>
  <div class="layout">
    <section class="panel">
      <h2>Votre service client, simplifié.</h2>
      <p>Un assistant intelligent pour aider votre boutique à communiquer avec ses clients.</p>
      <ul class="features">
        <li>Réponses automatiques assistées par IA</li>
        <li>Interface adaptée à tous les écrans</li>
        <li>Communication en plusieurs langues</li>
        <li>Une expérience simple et rapide</li>
      </ul>
    </section>
    <section class="panel chat" id="demo">
      <h2>Essayez COLA AI</h2>
      <div class="messages" id="messages">
        <div class="msg bot">Bonjour ! Je suis l'assistant COLA AI. Comment puis-je vous aider ?</div>
      </div>
      <form id="chatForm">
        <input id="message" maxlength="1000" placeholder="Écrivez votre message..." required>
        <button id="send" type="submit">Envoyer</button>
      </form>
      <div class="status" id="status">Assistant de démonstration</div>
    </section>
  </div>
</main>
<footer>© 2026 COLA AI CUSTOMER SUPPORT</footer>
<script>
const form=document.getElementById("chatForm");
const input=document.getElementById("message");
const messages=document.getElementById("messages");
const statusText=document.getElementById("status");
const send=document.getElementById("send");

function addMessage(text,type){
  const div=document.createElement("div");
  div.className="msg "+type;
  div.textContent=text;
  messages.appendChild(div);
  messages.scrollTop=messages.scrollHeight;
}

form.addEventListener("submit",async function(e){
  e.preventDefault();
  const message=input.value.trim();
  if(!message)return;
  addMessage(message,"user");
  input.value="";
  send.disabled=true;
  statusText.textContent="COLA AI prépare une réponse...";
  try{
    const response=await fetch("/api/support/message",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({
        store_id:"demo_boutique",
        message:message
      })
    });
    const data=await response.json();
    if(!response.ok||!data.success){
      throw new Error(data.details||data.error||"Erreur du serveur");
    }
    addMessage(data.ai_response,"bot");
    statusText.textContent="Réponse générée par COLA AI";
  }catch(error){
    addMessage("Désolé, une erreur est survenue. Veuillez réessayer.","bot");
    statusText.textContent="Erreur : "+error.message;
  }finally{
    send.disabled=false;
    input.focus();
  }
});
</script>
</body>
</html>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const headers = {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    };

    const json = (data, status = 200) =>
      new Response(JSON.stringify(data), { status, headers });

    if (request.method === "GET" && url.pathname === "/") {
      return new Response(html, {
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store"
        }
      });
    }

    if (request.method === "GET" && url.pathname === "/health") {
      return json({
        success: true,
        service: "COLA AI CUSTOMER SUPPORT",
        status: "online",
        version: "1.0.0"
      });
    }

    if (request.method === "GET" && url.pathname === "/api/support/status") {
      return json({
        success: true,
        support: "available",
        ai: env.AI ? "connected" : "not_connected",
        version: "1.0.0"
      });
    }

    if (request.method === "POST" && url.pathname === "/api/support/message") {
      let body;
      try {
        body = await request.json();
      } catch {
        return json({ success: false, error: "Invalid JSON." }, 400);
      }

      const message = typeof body.message === "string" ? body.message.trim() : "";
      const storeId = typeof body.store_id === "string" ? body.store_id.trim() : "";

      if (!message || !storeId) {
        return json({ success: false, error: "store_id and message are required." }, 400);
      }

      if (message.length > 5000 || storeId.length > 100) {
        return json({ success: false, error: "Input is too long." }, 400);
      }

      if (!env.AI) {
        return json({ success: false, error: "AI binding is missing." }, 503);
      }

      try {
        const result = await env.AI.run(MODEL, {
          messages: [
            {
              role: "system",
              content: "You are COLA AI CUSTOMER SUPPORT, a professional e-commerce customer service assistant. Reply in the same language as the customer. Be polite, clear and concise. Never invent prices, stock, delivery dates or order information. Ask for clarification when information is missing. Never request passwords or full payment card details."
            },
            { role: "user", content: message }
          ],
          max_tokens: 300,
          temperature: 0.3,
          chat_template_kwargs: { enable_thinking: false }
        });

        const answer = result?.response ||
          result?.choices?.[0]?.message?.content || "";

        if (typeof answer !== "string" || !answer.trim()) {
          return json({
            success: false,
            error: "The AI returned an empty response."
          }, 502);
        }

        return json({
          success: true,
          received: true,
          store_id: storeId,
          ai_response: answer.trim(),
          status: "answered_by_ai"
        });
      } catch (error) {
        return json({
          success: false,
          error: "AI request failed.",
          details: String(error?.message || error).slice(0, 500)
        }, 502);
      }
    }

    return json({ success: false, error: "Endpoint not found." }, 404);
  }
};
