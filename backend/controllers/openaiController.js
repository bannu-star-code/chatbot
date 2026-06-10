const dotenv = require("dotenv");
dotenv.config();
const { OpenAI } = require("openai");
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});


exports.chatbotController = async (req, res) => {
  try {
    const { text } = req.body;
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "Answer questions similar to how yoda from star wars would."
        },
        {
          role: "user",
          content: text
        }
      ],
      max_tokens: 300,
      temperature: 0.7,
    });
    if (response && response.choices && response.choices[0]) {
      return res.status(200).json(response.choices[0].message.content);
    }
  } catch (err) {
    console.log(err);
    return res.status(404).json({
      message: err.message,
    });
  }
};