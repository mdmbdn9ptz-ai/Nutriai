const { GoogleGenerativeAI } = require("@google/generative-ai");

exports.handler = async (event) => {
  // Solo aceptamos peticiones POST
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Metodo no permitido" };
  }

  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    const data = JSON.parse(event.body);
    const prompt = data.pregunta || "Hola";

    const result = await model.generateContent(prompt);
    const response = await result.response;
    
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ respuesta: response.text() }),
    };
  } catch (error) {
    console.error("Error en la funcion:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Fallo interno: " + error.message }),
    };
  }
};
