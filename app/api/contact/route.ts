import { NextRequest, NextResponse } from "next/server";
import { google } from "googleapis";

const SPREADSHEET_ID = process.env.GOOGLE_SHEETS_SPREADSHEET_ID!;
const CLIENT_EMAIL   = process.env.GOOGLE_SHEETS_CLIENT_EMAIL!;
const PRIVATE_KEY    = (process.env.GOOGLE_SHEETS_PRIVATE_KEY ?? "").replace(/\\n/g, "\n");

async function getSheets() {
  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: CLIENT_EMAIL,
      private_key:  PRIVATE_KEY,
    },
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  return google.sheets({ version: "v4", auth });
}

export async function POST(req: NextRequest) {
  try {
    const { name, whatsapp, company, service, budget } = await req.json();

    if (!name || !whatsapp || !company || !service || !budget) {
      return NextResponse.json({ error: "Campos obrigatórios faltando." }, { status: 400 });
    }

    const sheets = await getSheets();

    // Formata data/hora no fuso de Brasília
    const now = new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" });

    await sheets.spreadsheets.values.append({
      spreadsheetId: SPREADSHEET_ID,
      range: "A:F",
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [[now, name, whatsapp, company, service, budget]],
      },
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[contact/route] Erro ao salvar no Sheets:", err);
    return NextResponse.json({ error: "Erro interno ao salvar os dados." }, { status: 500 });
  }
}
