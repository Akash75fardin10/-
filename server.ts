import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProduction = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  app.use(express.json());

  // Robust Smart Fallback & Gemini AI Chat Handler
  app.post('/api/chat', async (req, res) => {
    const { message, products, orders, lang = 'bn' } = req.body;
    const isBn = lang === 'bn';

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      const query = (message || '').trim().toLowerCase();

      // 1. Try Gemini AI if API key is present
      if (apiKey) {
        try {
          const ai = new GoogleGenAI({ apiKey });
          const response = await ai.models.generateContent({
            model: 'models/gemini-3.5-flash-lite',
            contents: `
You are "VoltBazar AI Assistant" (ভোল্টবাজার এআই সহকারী), the official 24/7 customer support chatbot for VoltBazar (ভোল্টবাজার), an authentic electronics store in Bangladesh.
Language requested: ${isBn ? 'Bengali (বাংলা)' : 'English'}.
Store Products Catalog:
${JSON.stringify(products, null, 2)}

Customer Orders Database:
${JSON.stringify(orders, null, 2)}

User Question: "${message}"

Instructions:
1. You can answer ANY question about laptops, smartphones, headphones, smartwatches, keyboards, prices in BDT, official warranties, cash on delivery (COD), 0% EMI, delivery charges (৳60 inside Dhaka, ৳120 outside), and store helpline (+880 1700-000000).
2. If the user asks about order tracking or order status (e.g. order ID like VB-849201 or phone number), lookup the order in Customer Orders Database and report its exact status, total amount, and delivery items.
3. Keep answers extremely polite, helpful, detailed, and formatted clearly in the requested language.
`,
          });

          if (response && response.text) {
            return res.json({ reply: response.text });
          }
        } catch (geminiErr: any) {
          console.warn('Gemini API call failed, falling back to smart rules engine:', geminiErr?.message);
        }
      }

      // 2. Deterministic Smart Fallback Engine (Guarantees 100% reliable answers for all common store questions)
      let reply = '';

      // Order Status Check
      const orderMatch = query.match(/vb-[0-9]+/i) || query.match(/[0-9]{6}/);
      if (orderMatch) {
        const searchId = orderMatch[0].toUpperCase();
        const foundOrder = orders.find(
          (o: any) => o.orderId.toUpperCase().includes(searchId) || o.phone.includes(searchId)
        );
        if (foundOrder) {
          reply = isBn
            ? `📦 **অর্ডার স্ট্যাটাস পাওয়া গেছে!**\nঅর্ডার আইডি: ${foundOrder.orderId}\nগ্রাহক: ${foundOrder.customerName}\nস্ট্যাটাস: ${foundOrder.status.toUpperCase()}\nসর্বমোট: ৳${foundOrder.total.toLocaleString('en-IN')}\nডেলিভারি ঠিকানা: ${foundOrder.address}`
            : `📦 **Order Status Found!**\nOrder ID: ${foundOrder.orderId}\nCustomer: ${foundOrder.customerName}\nStatus: ${foundOrder.status.toUpperCase()}\nTotal: ৳${foundOrder.total.toLocaleString('en-IN')}\nAddress: ${foundOrder.address}`;
        } else {
          reply = isBn
            ? `দুঃখিত, "${searchId}" দিয়ে কোনো অর্ডার খুঁজে পাওয়া যায়নি। আপনার সঠিক অর্ডার আইডি (যেমন: VB-849201) অথবা রেজিস্টার্ড মোবাইল নম্বর দিয়ে আবার চেষ্টা করুন।`
            : `Sorry, no order found matching "${searchId}". Please check your Order ID (e.g. VB-849201) or phone number.`;
        }
      } else if (query.includes('price') || query.includes('দাম') || query.includes('কয়টাকা') || query.includes('কত')) {
        const matchedProduct = products.find((p: any) => {
          const nameStr = (p.bn.name + ' ' + p.en.name + ' ' + p.brand).toLowerCase();
          return query.split(' ').some((word: string) => word.length > 2 && nameStr.includes(word));
        });

        if (matchedProduct) {
          const pInfo = matchedProduct[isBn ? 'bn' : 'en'];
          reply = isBn
            ? `🏷️ **${pInfo.name}**\nমূল্য: ৳${matchedProduct.price.toLocaleString('en-IN')} (পূর্বের মূল্য: ৳${matchedProduct.oldPrice.toLocaleString('en-IN')})\nস্ট্যাটাস: ${matchedProduct.inStock ? 'ইন স্টক ✅' : 'স্টক আউট ❌'}\nওয়ারেন্টি: ${pInfo.warranty}\nস্পেক: ${pInfo.shortSpec}`
            : `🏷️ **${pInfo.name}**\nPrice: ৳${matchedProduct.price.toLocaleString('en-IN')} (Old: ৳${matchedProduct.oldPrice.toLocaleString('en-IN')})\nStatus: ${matchedProduct.inStock ? 'In Stock ✅' : 'Out of Stock ❌'}\nWarranty: ${pInfo.warranty}\nSpec: ${pInfo.shortSpec}`;
        } else {
          reply = isBn
            ? `আমাদের কাছে ল্যাপটপ (MacBook Air M3, Galaxy Book4), স্মার্টফোন (Galaxy S24 Ultra, iPhone 16 Pro), হেডফোন (Sony WH-1000XM5, AirPods Pro), স্মার্টওয়াচ (Garmin Venu 3) এবং মেকানিক্যাল কিবোর্ড রয়েছে। আপনি নির্দিষ্ট কোনো পণ্যের নাম লিখে জিজ্ঞেস করতে পারেন!`
            : `We offer laptops (MacBook Air, Galaxy Book), smartphones (Galaxy S24, iPhone 16 Pro), audio gear (Sony, AirPods), smartwatches, and mechanical keyboards. Ask for any specific product!`;
        }
      } else if (query.includes('warranty') || query.includes('ওয়ারেন্টি') || query.includes('গ্যারান্টি')) {
        reply = isBn
          ? `🛡️ **ভোল্টবাজার ওয়ারেন্টি পলিসি:**\nআমাদের প্রতিটি পণ্যের সাথে ১০০% আসল অফিশিয়াল ব্র্যান্ড ওয়ারেন্টি (১ বছর) এবং ৭ দিনের রিপ্লেসমেন্ট গ্যারান্টি রয়েছে।`
          : `🛡️ **VoltBazar Warranty Policy:**\nAll products come with 100% official brand warranty (1 Year) and a 7-day hassle-free replacement policy.`;
      } else if (query.includes('delivery') || query.includes('ডেলিভারি') || query.includes('shipping') || query.includes('charge')) {
        reply = isBn
          ? `🚚 **ডেলিভারি চার্জ ও সময়:**\n- ঢাকার ভেতরে: ৳৬০ (২৪–৪৮ ঘণ্টা)\n- ঢাকার বাইরে: ৳১২০ (৪৮–৭২ ঘণ্টা)\nসারা দেশে ক্যাশ অন ডেলিভারি (COD) সুবিধা রয়েছে।`
          : `🚚 **Delivery & Shipping:**\n- Inside Dhaka: ৳60 (24–48 hours)\n- Outside Dhaka: ৳120 (48–72 hours)\nCash on Delivery (COD) is available nationwide.`;
      } else if (query.includes('emi') || query.includes('কিস্তি')) {
        reply = isBn
          ? `💳 **০% সহজ ইএমআই সুবিধা:**\nআপনি প্রধান ক্রেডিট কার্ডগুলোর মাধ্যমে ১২ মাস পর্যন্ত ০% ইন্টারেস্টে কিস্তিতে যেকোনো ফ্ল্যাগশিপ পণ্য কিনতে পারেন।`
          : `💳 **0% Easy EMI:**\nEnjoy up to 12 months 0% EMI installment facilities with major credit cards.`;
      } else if (query.includes('help') || query.includes('helpline') || query.includes('ফোন') || query.includes('যোগাযোগ') || query.includes('contact')) {
        reply = isBn
          ? `📞 **কাস্টমার সাপোর্ট ও হেল্পলাইন:**\nফোন: +880 1700-000000\nসময়: সকাল ১০টা – রাত ১০টা\nইমেইল: support@voltbazar.com`
          : `📞 **Customer Support Helpline:**\nPhone: +880 1700-000000\nHours: 10:00 AM – 10:00 PM\nEmail: support@voltbazar.com`;
      } else {
        reply = isBn
          ? `স্বাগতম! ভোল্টবাজার এআই সহকারী আপনাকে যেকোনো পণ্য, দাম, স্পেসিফিকেশন, ওয়ারেন্টি, ডেলিভারি চার্জ অথবা আপনার অর্ডার স্ট্যাটাস (অর্ডার আইডি দিয়ে) জানাতে প্রস্তুত। আপনার কী জানতে ইচ্ছে করছে বলুন?`
          : `Welcome! VoltBazar Assistant is here to help you with product details, pricing, warranty, delivery, or order tracking. How can I assist you today?`;
      }

      res.json({ reply });
    } catch (err: any) {
      console.error('Chat API Error:', err);
      res.json({
        reply:
          isBn
            ? 'ধন্যবাদ! ভোল্টবাজারে আপনাকে স্বাগতম। আপনি আমাদের ক্যাটালগ থেকে যেকোনো পণ্য দেখতে পারেন বা হেল্পলাইনে যোগাযোগ করতে পারেন (+880 1700-000000)।'
            : 'Welcome to VoltBazar! Feel free to browse our catalog or contact our helpline at +880 1700-000000.',
      });
    }
  });

  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  const port = process.env.PORT || 3000;
  app.listen(Number(port), '0.0.0.0', () => {
    console.log(`VoltBazar server running on http://0.0.0.0:${port}`);
  });
}

startServer();
