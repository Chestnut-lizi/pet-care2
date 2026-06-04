import { NextResponse } from "next/server";
import pg from "pg";

export const runtime = "nodejs";

type AppointmentInput = {
  name?: unknown;
  phone?: unknown;
  pet?: unknown;
  service?: unknown;
  arrivalTime?: unknown;
  message?: unknown;
};

const { Pool } = pg;

declare global {
  // eslint-disable-next-line no-var
  var appointmentPool: pg.Pool | undefined;
}

function getPool() {
  const connectionString =
    process.env.POSTGRES_URL ||
    process.env.DATABASE_URL ||
    process.env.SUPABASE_DB_URL;

  if (!connectionString) {
    throw new Error("Missing POSTGRES_URL, DATABASE_URL, or SUPABASE_DB_URL");
  }

  if (!globalThis.appointmentPool) {
    const databaseUrl = new URL(connectionString);
    databaseUrl.searchParams.delete("sslmode");

    globalThis.appointmentPool = new Pool({
      connectionString: databaseUrl.toString(),
      max: 3,
      ssl: databaseUrl.hostname === "localhost" || databaseUrl.hostname === "127.0.0.1"
        ? undefined
        : { rejectUnauthorized: false }
    });
  }

  return globalThis.appointmentPool;
}

function cleanText(value: unknown, maxLength: number) {
  if (typeof value !== "string") {
    return "";
  }

  return value.trim().slice(0, maxLength);
}

function cleanTime(value: unknown) {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  return /^\d{2}:\d{2}$/.test(trimmed) ? trimmed : null;
}

function getClientIp(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  return forwardedFor?.split(",")[0]?.trim() || null;
}

export async function POST(request: Request) {
  let input: AppointmentInput;

  try {
    input = (await request.json()) as AppointmentInput;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const ownerName = cleanText(input.name, 80);
  const phone = cleanText(input.phone, 30);
  const petInfo = cleanText(input.pet, 300);
  const service = cleanText(input.service, 80);
  const arrivalTime = cleanTime(input.arrivalTime);
  const message = cleanText(input.message, 1000) || null;

  if (!ownerName || !phone || !petInfo || !service) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  if (!/^[0-9\s\-+]{7,30}$/.test(phone)) {
    return NextResponse.json({ error: "Invalid phone" }, { status: 400 });
  }

  try {
    const pool = getPool();
    const result = await pool.query<{ id: string }>(
      `insert into public.appointments
        (owner_name, phone, pet_info, service, arrival_time, message, user_agent, requester_ip)
       values
        ($1, $2, $3, $4, $5, $6, $7, $8)
       returning id`,
      [
        ownerName,
        phone,
        petInfo,
        service,
        arrivalTime,
        message,
        request.headers.get("user-agent"),
        getClientIp(request)
      ]
    );

    return NextResponse.json({ id: result.rows[0].id }, { status: 201 });
  } catch (error) {
    console.error("Failed to create appointment", error);
    return NextResponse.json({ error: "Failed to create appointment" }, { status: 500 });
  }
}
