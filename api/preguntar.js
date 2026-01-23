const { GoogleGenerativeAI } = require("@google/generative-ai");

export default async function handler(req, res) {
  // Solo permitimos POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  try {
    // Usamos la variable que configurarás en Vercel
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    
    // IMPORTANTE: gemini-1.5-flash para evitar el error 404 que viste en Google Studio
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    const { pregunta } = req.body;

    const result = await model.generateContent(pregunta || "Hola");
    const response = await result.response;
    
    return res.status(200).json({ respuesta: response.text() });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({ error: "Fallo en la IA: " + error.message });
  }
}
