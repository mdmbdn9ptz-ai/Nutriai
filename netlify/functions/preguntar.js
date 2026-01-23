const { GoogleGenerativeAI } = require("@google/generative-ai");

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return { statusCode: 405, body: "No permitido" };

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const { pregunta } = JSON.parse(event.body);

  try {
    const result = await model.generateContent(pregunta);
    const response = await result.response;
    return {
      statusCode: 200,
      body: JSON.stringify({ respuesta: response.text() }),
    };
  } catch (error) {
    return { statusCode: 500, body: "Error en la IA" };
  }
};
