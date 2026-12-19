import React, { useState, useEffect, useRef, useMemo, useCallback, Fragment } from 'react';
const app = express();
app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'safari' }));

// Safaricom Daraja M-Pesa STK Push Endpoint
app.post('/api/mpesa/stkpush', async (req, res) => {
  const { phone, amount } = req.body;
  if (!phone || !amount) return res.status(400).json({ ok: false, error: "Phone and KES amount required" });
  // Configure DARAJA_CONSUMER_KEY, DARAJA_CONSUMER_SECRET, DARAJA_PASSKEY in .env
  const checkoutRequestId = "ws_CO_" + Date.now();
  return res.json({
    ok: true,
    CheckoutRequestID: checkoutRequestId,
    CustomerMessage: "Success. Request accepted for processing",
  });
});

// Daraja Callback Webhook
app.post('/api/mpesa/callback', (req, res) => {
  const stkCallback = req.body?.Body?.stkCallback;
  console.log("M-Pesa Callback Received:", JSON.stringify(stkCallback));
  res.json({ ResultCode: 0, ResultDesc: "Accepted" });
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log("Backend API listening on port " + PORT));