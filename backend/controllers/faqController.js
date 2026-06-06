import FAQ from "../models/FAQ.js";

// 📌 Get all FAQs
export const getFAQs = async (req, res) => {
  try {
    const faqs = await FAQ.find().sort({ createdAt: -1 });
    res.json(faqs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📌 Add new FAQ
export const createFAQ = async (req, res) => {
  try {
    const { question, answer } = req.body;

    const newFaq = new FAQ({
      question,
      answer,
    });

    const savedFaq = await newFaq.save();
    res.status(201).json(savedFaq);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};