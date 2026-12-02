"use client";

import {
  Button,
  FieldError,
  Form,
  Input,
  Label,
  ListBox,
  Select,
  TextArea,
  TextField,
} from "@heroui/react";
import { useState } from "react";
import { Send } from "lucide-react";
import { getWhatsAppUrl, serviceOptions } from "@/data/contact";

type Status =
  | { kind: "idle" }
  | { kind: "opened-whatsapp" }
  | { kind: "not-configured" };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateEmail(value: string) {
  return emailPattern.test(value.trim()) ? null : "Masukkan alamat email yang valid.";
}

function validatePhone(value: string) {
  const digits = value.replace(/[\s\-()+]/g, "");
  if (!/^\d+$/.test(digits)) return "Nomor WhatsApp hanya boleh berisi angka.";
  if (digits.length < 9 || digits.length > 15) {
    return "Nomor WhatsApp harus terdiri dari 9–15 digit.";
  }
  return null;
}

/**
 * Client-side validated consultation form.
 *
 * There is NO backend: nothing is stored or emailed. When a WhatsApp number is
 * configured, a valid submission opens WhatsApp with the details prefilled so
 * the visitor sends them. Otherwise the form says plainly that it is not yet
 * connected, instead of pretending the message was delivered.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [service, setService] = useState<string | null>(null);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const serviceLabel =
      serviceOptions.find((option) => option.id === service)?.label ?? "-";

    const message = [
      "Halo Pandawa IT Solution, saya ingin berkonsultasi.",
      "",
      `Nama: ${get("name")}`,
      `Perusahaan/Institusi: ${get("company") || "-"}`,
      `Email: ${get("email")}`,
      `WhatsApp: ${get("phone")}`,
      `Layanan: ${serviceLabel}`,
      "",
      "Kebutuhan:",
      get("details"),
    ].join("\n");

    const url = getWhatsAppUrl(message);
    if (!url) {
      setStatus({ kind: "not-configured" });
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
    setStatus({ kind: "opened-whatsapp" });
  };

  return (
    <Form
      onSubmit={onSubmit}
      aria-label="Formulir konsultasi"
      className="flex flex-col gap-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField isRequired name="name" variant="secondary" autoComplete="name">
          <Label>Nama Lengkap</Label>
          <Input placeholder="Nama Anda" />
          <FieldError />
        </TextField>

        <TextField name="company" variant="secondary" autoComplete="organization">
          <Label>Nama Perusahaan / Institusi</Label>
          <Input placeholder="Opsional" />
        </TextField>

        <TextField
          isRequired
          name="email"
          type="email"
          variant="secondary"
          autoComplete="email"
          validate={validateEmail}
        >
          <Label>Email</Label>
          <Input placeholder="nama@perusahaan.com" />
          <FieldError />
        </TextField>

        <TextField
          isRequired
          name="phone"
          type="tel"
          variant="secondary"
          autoComplete="tel"
          validate={validatePhone}
        >
          <Label>Nomor WhatsApp</Label>
          <Input placeholder="08xxxxxxxxxx" inputMode="tel" />
          <FieldError />
        </TextField>
      </div>

      <Select
        isRequired
        name="service"
        variant="secondary"
        placeholder="Pilih layanan"
        value={service}
        onChange={(value) => setService(value == null ? null : String(value))}
      >
        <Label>Layanan yang Dibutuhkan</Label>
        <Select.Trigger>
          <Select.Value />
          <Select.Indicator />
        </Select.Trigger>
        <FieldError />
        <Select.Popover>
          <ListBox>
            {serviceOptions.map((option) => (
              <ListBox.Item key={option.id} id={option.id} textValue={option.label}>
                {option.label}
                <ListBox.ItemIndicator />
              </ListBox.Item>
            ))}
          </ListBox>
        </Select.Popover>
      </Select>

      <TextField
        isRequired
        name="details"
        variant="secondary"
        validate={(value) =>
          value.trim().length >= 10 ? null : "Jelaskan kebutuhan Anda minimal 10 karakter."
        }
      >
        <Label>Deskripsi Kebutuhan</Label>
        <TextArea rows={4} placeholder="Ceritakan kebutuhan atau tantangan IT Anda" />
        <FieldError />
      </TextField>

      <Button type="submit" size="lg" fullWidth className="rounded-xl font-semibold">
        <Send aria-hidden="true" className="size-4" />
        Kirim Konsultasi
      </Button>

      <div aria-live="polite" className="min-h-0 text-sm leading-relaxed">
        {status.kind === "opened-whatsapp" ? (
          <p className="rounded-xl bg-tint px-4 py-3 text-navy">
            WhatsApp dibuka dengan detail Anda sudah terisi. Pesan baru terkirim setelah Anda
            menekan tombol kirim di WhatsApp.
          </p>
        ) : null}
        {status.kind === "not-configured" ? (
          <p role="status" className="rounded-xl bg-amber-50 px-4 py-3 text-amber-900">
            Formulir ini belum terhubung ke pengiriman pesan, sehingga data Anda belum
            terkirim ke tim kami. Nomor WhatsApp bisnis belum dikonfigurasi.
          </p>
        ) : null}
      </div>
    </Form>
  );
}
