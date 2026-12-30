"use client";

import {
  AlertCircle,
  Check,
  CheckCircle2,
  ClipboardCheck,
  ImagePlus,
  Info,
  MapPin,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { useEffect, useRef, useState, type DragEvent, type FormEvent } from "react";
import type { SubmitReportField, SubmitReportResult } from "@/app/actions/reports";
import { FormSection } from "@/components/lapor/FormSection";
import { LocationPickerMap } from "@/components/map/LocationPickerMap";
import { Button } from "@/components/ui/Button";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { Field } from "@/components/ui/Field";
import {
  BANDAR_LAMPUNG_KECAMATAN,
  CATEGORY_EXAMPLES,
  CATEGORY_LABELS,
  REPORT_CATEGORIES,
  type Kecamatan,
  type ReportCategory,
} from "@/lib/constants";
import { formatCoordinates, KECAMATAN_CENTERS, type Coordinates } from "@/lib/coordinates";
import { COPY } from "@/lib/copy";
import { formatFileSize, MAX_PHOTO_BYTES } from "@/lib/photo";
import { reportSubmissionSchema } from "@/lib/validation";
import { ConfirmationView } from "./ConfirmationView";

interface ReportFormProps {
  action: (formData: FormData) => Promise<SubmitReportResult>;
  initialCategory?: ReportCategory | "";
}

interface FormValues {
  category: ReportCategory | "";
  title: string;
  description: string;
  kecamatan: string;
  kelurahan: string;
  address_detail: string;
  incident_date: string;
}

const FIELD_IDS: Record<SubmitReportField, string> = {
  category: "field-category",
  title: "field-title",
  description: "field-description",
  kecamatan: "field-kecamatan",
  kelurahan: "field-kelurahan",
  address_detail: "field-address-detail",
  latitude: "field-coordinates",
  longitude: "field-coordinates",
  incident_date: "field-incident-date",
  photo: "field-photo",
};

const FIELD_LABELS: Record<SubmitReportField, string> = {
  category: COPY.reportForm.categoryLabel,
  title: COPY.reportForm.titleLabel,
  description: COPY.reportForm.descriptionLabel,
  kecamatan: COPY.reportForm.kecamatanLabel,
  kelurahan: COPY.reportForm.kelurahanLabel,
  address_detail: COPY.reportForm.addressDetailLabel,
  latitude: "Titik koordinat lokasi",
  longitude: "Titik koordinat lokasi",
  incident_date: COPY.reportForm.incidentDateLabel,
  photo: COPY.reportForm.photoLabel,
};

function getTodayJakarta(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function ReportForm({ action, initialCategory = "" }: ReportFormProps) {
  const [values, setValues] = useState<FormValues>({
    category: initialCategory,
    title: "",
    description: "",
    kecamatan: "",
    kelurahan: "",
    address_detail: "",
    incident_date: "",
  });
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<SubmitReportField, string>>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [coordinates, setCoordinates] = useState<Coordinates | null>(null);
  const [honeypot, setHoneypot] = useState("");

  const summaryRef = useRef<HTMLDivElement | null>(null);
  const photoInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      if (photoPreviewUrl) {
        URL.revokeObjectURL(photoPreviewUrl);
      }
    };
  }, [photoPreviewUrl]);

  if (submittedCode) {
    return <ConfirmationView trackingCode={submittedCode} />;
  }

  // Live section completion state for step indicator
  const step1Done =
    Boolean(values.category) &&
    values.title.trim().length >= 5 &&
    values.description.trim().length >= 20;
  const step2Done = Boolean(values.kecamatan) && values.address_detail.trim().length >= 5;
  const step3Done = Boolean(photoFile && !fieldErrors.photo);
  const step4Done = confirmed && step1Done && step2Done;

  const progressSteps = [
    { label: "Permasalahan", done: step1Done },
    { label: "Lokasi", done: step2Done },
    { label: "Bukti", done: step3Done, optional: true },
    { label: "Konfirmasi", done: step4Done },
  ];

  function validateSingleField(field: keyof FormValues, nextValues: FormValues) {
    const parsed = reportSubmissionSchema.safeParse({
      ...nextValues,
      website: "",
    });
    if (parsed.success) {
      setFieldErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
      return;
    }

    const issue = parsed.error.issues.find((item) => item.path[0] === field);
    setFieldErrors((prev) => {
      const copy = { ...prev };
      if (issue) {
        copy[field] = issue.message;
      } else {
        delete copy[field];
      }
      return copy;
    });
  }

  function handlePhotoChange(file: File | null) {
    if (photoPreviewUrl) {
      URL.revokeObjectURL(photoPreviewUrl);
      setPhotoPreviewUrl(null);
    }

    if (!file) {
      setPhotoFile(null);
      setFieldErrors((prev) => {
        const copy = { ...prev };
        delete copy.photo;
        return copy;
      });
      return;
    }

    setPhotoFile(file);

    if (file.size > MAX_PHOTO_BYTES) {
      setFieldErrors((prev) => ({
        ...prev,
        photo: "Ukuran foto maksimal 2 MB. Perkecil foto lalu pilih ulang.",
      }));
      return;
    }

    setFieldErrors((prev) => {
      const copy = { ...prev };
      delete copy.photo;
      return copy;
    });

    if (typeof URL.createObjectURL === "function") {
      setPhotoPreviewUrl(URL.createObjectURL(file));
    }
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setIsDragOver(false);
    const droppedFile = event.dataTransfer.files?.[0] ?? null;
    if (droppedFile) {
      handlePhotoChange(droppedFile);
    }
  }

  function handleRemovePhoto() {
    handlePhotoChange(null);
    if (photoInputRef.current) {
      photoInputRef.current.value = "";
    }
  }

  function focusErrorSummary() {
    requestAnimationFrame(() => {
      summaryRef.current?.focus();
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    setFormError(null);

    const parsed = reportSubmissionSchema.safeParse({
      ...values,
      website: honeypot,
    });

    const nextErrors: Partial<Record<SubmitReportField, string>> = {};
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as SubmitReportField | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
    }

    if (photoFile && photoFile.size > MAX_PHOTO_BYTES) {
      nextErrors.photo = "Ukuran foto maksimal 2 MB. Perkecil foto lalu pilih ulang.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      focusErrorSummary();
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const payload = new FormData();
      payload.set("category", values.category);
      payload.set("title", values.title);
      payload.set("description", values.description);
      payload.set("kecamatan", values.kecamatan);
      payload.set("kelurahan", values.kelurahan);
      payload.set("address_detail", values.address_detail);
      if (coordinates) {
        payload.set("latitude", String(coordinates.latitude));
        payload.set("longitude", String(coordinates.longitude));
      }
      payload.set("incident_date", values.incident_date);
      payload.set("website", honeypot);
      if (photoFile) {
        payload.set("photo", photoFile);
      }

      const result = await action(payload);

      if (result.status === "success") {
        setSubmittedCode(result.trackingCode);
        return;
      }

      if (result.status === "validation_error") {
        setFieldErrors(result.fieldErrors);
        if (result.formError) setFormError(result.formError);
        focusErrorSummary();
        return;
      }

      if (result.status === "error") {
        setFormError(result.formError);
        focusErrorSummary();
      }
    } catch {
      setFormError(COPY.reportForm.serverError);
      focusErrorSummary();
    } finally {
      setIsSubmitting(false);
    }
  }

  const errorEntries = (Object.keys(fieldErrors) as SubmitReportField[])
    .filter((key) => Boolean(fieldErrors[key]))
    .map((key) => ({
      field: key,
      id: FIELD_IDS[key],
      label: FIELD_LABELS[key],
      message: fieldErrors[key] as string,
    }));

  const hasErrors = errorEntries.length > 0 || Boolean(formError);

  return (
    <div className="space-y-6">
      {/* Step Progress Indicator Bar */}
      <nav aria-label="Tahapan pengisian laporan" className="surface-card px-4 py-3.5 sm:px-6">
        <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-2">
          {progressSteps.map((step, index) => (
            <li key={step.label} className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className={[
                  "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold tabular-nums transition-colors",
                  step.done
                    ? "bg-emerald-600 text-white"
                    : "border border-border-input bg-permukaan text-batu",
                ].join(" ")}
              >
                {step.done ? <Check size={13} strokeWidth={2.5} /> : index + 1}
              </span>
              <span
                className={[
                  "truncate text-xs font-semibold sm:text-[13px]",
                  step.done ? "text-hijau-rambu" : "text-batu",
                ].join(" ")}
              >
                {step.label}
                {step.optional ? (
                  <span className="hidden font-normal text-tiang lg:inline"> (opsional)</span>
                ) : null}
              </span>
            </li>
          ))}
        </ol>
      </nav>

      {/* Main 2-column layout on desktop */}
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_320px] lg:gap-8">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-6"
          aria-describedby={hasErrors ? "form-error-summary" : undefined}
        >
          {hasErrors ? (
            <div
              id="form-error-summary"
              ref={summaryRef}
              tabIndex={-1}
              role="alert"
              className="rounded-[12px] border border-red-200 bg-merah-rambu-bg p-4 text-aspal"
            >
              <div className="flex items-start gap-3">
                <AlertCircle
                  size={20}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-merah-rambu"
                />
                <div className="space-y-2">
                  <p className="text-sm font-bold text-merah-rambu">
                    {formError ?? COPY.reportForm.errorSummaryTitle}
                  </p>
                  {errorEntries.length > 0 ? (
                    <ul className="list-disc space-y-1 pl-5 text-sm">
                      {errorEntries.map((item) => (
                        <li key={item.field}>
                          <a
                            href={`#${item.id}`}
                            className="font-semibold text-aspal underline underline-offset-2 hover:text-hijau-rambu"
                          >
                            {item.label}: {item.message}
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            </div>
          ) : null}

          {/* Honeypot anti-spam tersembunyi dan tidak dapat difokus */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden select-none"
          >
            <label htmlFor="field-website">Situs web</label>
            <input
              id="field-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          {/* Section 1 — Informasi Permasalahan */}
          <FormSection
            id="section-what"
            stepNumber={1}
            title={COPY.reportForm.sectionWhat}
            description="Pilih kategori yang paling sesuai dan jelaskan kondisi kerusakan secara ringkas."
            completed={step1Done}
          >
            <div className="space-y-2.5" id={FIELD_IDS.category}>
              <p className="text-[15px] font-semibold text-aspal">
                {COPY.reportForm.categoryLabel}
                <span className="ml-1 text-merah-rambu" aria-hidden="true">
                  *
                </span>
              </p>
              <div
                role="radiogroup"
                aria-label={COPY.reportForm.categoryLabel}
                aria-invalid={fieldErrors.category ? true : undefined}
                aria-describedby={fieldErrors.category ? "category-error" : undefined}
                className="grid grid-cols-1 gap-3 sm:grid-cols-2"
              >
                {REPORT_CATEGORIES.map((category) => {
                  const checked = values.category === category;
                  return (
                    <label
                      key={category}
                      className={[
                        "relative flex min-h-[76px] cursor-pointer items-start gap-3 rounded-[10px] p-3.5 transition-all duration-150",
                        "focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-hijau-rambu",
                        checked
                          ? "border-2 border-hijau-rambu bg-hijau-muda shadow-[0_2px_8px_-2px_rgba(6,95,70,0.12)]"
                          : "border border-border-input bg-kertas hover:border-tiang hover:bg-permukaan/70",
                      ].join(" ")}
                    >
                      <input
                        type="radio"
                        name="category"
                        value={category}
                        checked={checked}
                        onChange={() => {
                          const next = { ...values, category };
                          setValues(next);
                          validateSingleField("category", next);
                        }}
                        className="sr-only"
                      />
                      <span
                        className={[
                          "mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border",
                          checked
                            ? "border-hijau-border bg-white text-hijau-rambu"
                            : "border-garis bg-permukaan text-batu",
                        ].join(" ")}
                      >
                        <CategoryIcon category={category} size={18} className="currentColor" />
                      </span>
                      <div className="min-w-0 flex-1 space-y-0.5 pr-5">
                        <span className="block text-[15px] font-semibold text-aspal">
                          {CATEGORY_LABELS[category]}
                        </span>
                        <span className="block text-xs leading-relaxed text-batu">
                          {CATEGORY_EXAMPLES[category]}
                        </span>
                      </div>
                      {checked ? (
                        <span
                          aria-hidden="true"
                          className="absolute right-3 top-3 inline-flex h-5 w-5 items-center justify-center rounded-full bg-hijau-rambu text-white"
                        >
                          <Check size={12} strokeWidth={3} />
                        </span>
                      ) : null}
                    </label>
                  );
                })}
              </div>
              {fieldErrors.category ? (
                <p
                  id="category-error"
                  role="alert"
                  className="flex items-start gap-1.5 text-sm font-medium text-merah-rambu"
                >
                  <AlertCircle
                    size={16}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0"
                  />
                  <span>{fieldErrors.category}</span>
                </p>
              ) : null}
            </div>

            <Field
              id={FIELD_IDS.title}
              label={COPY.reportForm.titleLabel}
              hint="Tulis ringkas masalah utama dan nama jalan atau fasilitasnya."
              required
              error={fieldErrors.title}
            >
              {({ inputProps }) => (
                <input
                  {...inputProps}
                  name="title"
                  type="text"
                  maxLength={120}
                  placeholder={COPY.reportForm.titlePlaceholder}
                  value={values.title}
                  onChange={(e) => setValues((prev) => ({ ...prev, title: e.target.value }))}
                  onBlur={() => validateSingleField("title", values)}
                />
              )}
            </Field>

            <Field
              id={FIELD_IDS.description}
              label={COPY.reportForm.descriptionLabel}
              hint="Minimal 20 karakter. Jelaskan ukuran perkiraan, kondisi, dan sejak kapan terjadi."
              required
              error={fieldErrors.description}
            >
              {({ inputProps }) => (
                <div>
                  <textarea
                    {...inputProps}
                    name="description"
                    rows={4}
                    maxLength={1000}
                    placeholder={COPY.reportForm.descriptionPlaceholder}
                    value={values.description}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, description: e.target.value }))
                    }
                    onBlur={() => validateSingleField("description", values)}
                  />
                  <div className="mt-1.5 flex items-center justify-between text-xs text-batu">
                    <span>
                      {values.description.trim().length < 20
                        ? `Kurang ${20 - values.description.trim().length} karakter lagi`
                        : "Panjang deskripsi memadai"}
                    </span>
                    <span className="font-mono tabular-nums">
                      {values.description.trim().length} / 1000
                    </span>
                  </div>
                </div>
              )}
            </Field>
          </FormSection>

          {/* Section 2 — Lokasi Kejadian */}
          <FormSection
            id="section-where"
            stepNumber={2}
            title={COPY.reportForm.sectionWhere}
            description="Tentukan wilayah kecamatan dan patokan agar lokasi mudah dikenali."
            completed={step2Done}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                id={FIELD_IDS.kecamatan}
                label={COPY.reportForm.kecamatanLabel}
                required
                error={fieldErrors.kecamatan}
              >
                {({ inputProps }) => (
                  <select
                    {...inputProps}
                    name="kecamatan"
                    value={values.kecamatan}
                    onChange={(e) => {
                      const next = { ...values, kecamatan: e.target.value };
                      setValues(next);
                      validateSingleField("kecamatan", next);
                    }}
                    onBlur={() => validateSingleField("kecamatan", values)}
                  >
                    <option value="">{COPY.reportForm.kecamatanPlaceholder}</option>
                    {BANDAR_LAMPUNG_KECAMATAN.map((kec) => (
                      <option key={kec} value={kec}>
                        {kec}
                      </option>
                    ))}
                  </select>
                )}
              </Field>

              <Field
                id={FIELD_IDS.kelurahan}
                label={COPY.reportForm.kelurahanLabel}
                error={fieldErrors.kelurahan}
              >
                {({ inputProps }) => (
                  <input
                    {...inputProps}
                    name="kelurahan"
                    type="text"
                    maxLength={80}
                    placeholder={COPY.reportForm.kelurahanPlaceholder}
                    value={values.kelurahan}
                    onChange={(e) => setValues((prev) => ({ ...prev, kelurahan: e.target.value }))}
                    onBlur={() => validateSingleField("kelurahan", values)}
                  />
                )}
              </Field>
            </div>

            <Field
              id={FIELD_IDS.address_detail}
              label={COPY.reportForm.addressDetailLabel}
              hint="Sebutkan nama jalan dan bangunan atau patokan terdekat."
              required
              error={fieldErrors.address_detail}
            >
              {({ inputProps }) => (
                <input
                  {...inputProps}
                  name="address_detail"
                  type="text"
                  maxLength={300}
                  placeholder={COPY.reportForm.addressDetailPlaceholder}
                  value={values.address_detail}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, address_detail: e.target.value }))
                  }
                  onBlur={() => validateSingleField("address_detail", values)}
                />
              )}
            </Field>

            <div className="sm:max-w-[260px]">
              <Field
                id={FIELD_IDS.incident_date}
                label={COPY.reportForm.incidentDateLabel}
                error={fieldErrors.incident_date}
              >
                {({ inputProps }) => (
                  <input
                    {...inputProps}
                    name="incident_date"
                    type="date"
                    max={getTodayJakarta()}
                    value={values.incident_date}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, incident_date: e.target.value }))
                    }
                    onBlur={() => validateSingleField("incident_date", values)}
                  />
                )}
              </Field>
            </div>

            <div id="field-coordinates" className="space-y-2 border-t border-garis pt-5">
              <div className="space-y-0.5">
                <p className="text-[15px] font-semibold text-aspal">
                  Titik Koordinat Lokasi (opsional)
                </p>
                <p className="text-sm text-batu">
                  Membantu memetakan lokasi kerusakan secara presisi di peta kota, selain alamat
                  tertulis.
                </p>
              </div>
              <LocationPickerMap
                value={coordinates}
                onChange={setCoordinates}
                focusCenter={
                  values.kecamatan && values.kecamatan in KECAMATAN_CENTERS
                    ? KECAMATAN_CENTERS[values.kecamatan as Kecamatan]
                    : null
                }
              />
            </div>
          </FormSection>

          {/* Section 3 — Bukti Pendukung */}
          <FormSection
            id="section-photo"
            stepNumber={3}
            title={COPY.reportForm.sectionPhoto}
            description="Lampirkan foto kondisi fasilitas publik bila tersedia (opsional)."
            completed={step3Done}
          >
            <div className="space-y-3">
              <div>
                <span className="block text-[15px] font-semibold text-aspal">
                  {COPY.reportForm.photoLabel}
                </span>
                <p id="photo-hint" className="mt-0.5 text-sm text-batu">
                  {COPY.reportForm.photoPrivacyHint}
                </p>
              </div>

              <input
                ref={photoInputRef}
                id={FIELD_IDS.photo}
                name="photo"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                aria-label={COPY.reportForm.photoLabel}
                aria-invalid={fieldErrors.photo ? true : undefined}
                aria-describedby={fieldErrors.photo ? "photo-hint photo-error" : "photo-hint"}
                onChange={(e) => handlePhotoChange(e.target.files?.[0] ?? null)}
                className="peer sr-only"
              />
              <label
                htmlFor={FIELD_IDS.photo}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragOver(true);
                }}
                onDragLeave={() => setIsDragOver(false)}
                onDrop={handleDrop}
                className={[
                  "flex min-h-[140px] cursor-pointer flex-col items-center justify-center gap-2 rounded-[10px] border-2 border-dashed px-5 py-7 text-center transition-all duration-150",
                  "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-hijau-rambu",
                  fieldErrors.photo
                    ? "border-merah-rambu bg-merah-rambu-bg"
                    : isDragOver
                      ? "border-hijau-rambu bg-hijau-muda"
                      : "border-border-input bg-permukaan/70 hover:border-hijau-rambu/60 hover:bg-hijau-muda/40",
                ].join(" ")}
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hijau-border bg-white text-hijau-rambu shadow-xs">
                  <ImagePlus size={22} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div className="space-y-0.5">
                  <span className="block text-[15px] font-semibold text-aspal">
                    Klik untuk memilih foto{" "}
                    <span className="font-normal text-batu">atau seret file ke sini</span>
                  </span>
                  <span className="block text-xs text-batu">
                    JPEG, PNG, atau WebP • Maksimal 2 MB
                  </span>
                </div>
              </label>

              {fieldErrors.photo ? (
                <div className="flex items-start gap-1.5 text-sm font-medium text-merah-rambu">
                  <AlertCircle
                    size={16}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0"
                  />
                  <p id="photo-error" role="alert">
                    {fieldErrors.photo}
                  </p>
                </div>
              ) : null}
            </div>

            {photoFile ? (
              <div className="space-y-3 rounded-[10px] border border-garis bg-permukaan p-3.5">
                {photoPreviewUrl && !fieldErrors.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={photoPreviewUrl}
                    alt="Pratinjau foto laporan"
                    className="max-h-72 w-full rounded-[8px] border border-garis object-cover"
                  />
                ) : null}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-aspal">{photoFile.name}</p>
                    <p className="text-xs text-batu">{formatFileSize(photoFile.size)}</p>
                  </div>
                  <Button type="button" variant="secondary" size="sm" onClick={handleRemovePhoto}>
                    <Trash2 size={15} strokeWidth={2} aria-hidden="true" />
                    <span>{COPY.reportForm.removePhoto}</span>
                  </Button>
                </div>
              </div>
            ) : null}
          </FormSection>

          {/* Section 4 — Konfirmasi Laporan */}
          <FormSection
            id="section-confirm"
            stepNumber={4}
            title={COPY.reportForm.sectionConfirm}
            description="Periksa kembali ringkasan informasi sebelum mengirim laporan Anda."
            completed={step4Done}
          >
            <dl className="divide-y divide-garis rounded-[10px] border border-garis bg-permukaan/60 text-sm">
              <div className="flex flex-col gap-0.5 px-4 py-3 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="font-medium text-batu">Kategori</dt>
                <dd className="font-semibold text-aspal">
                  {values.category ? CATEGORY_LABELS[values.category] : "Belum dipilih"}
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 px-4 py-3 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="font-medium text-batu">Judul Laporan</dt>
                <dd className="font-semibold text-aspal sm:text-right">
                  {values.title.trim() || "Belum diisi"}
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 px-4 py-3 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="font-medium text-batu">Lokasi</dt>
                <dd className="font-semibold text-aspal sm:text-right">
                  {values.kecamatan
                    ? `${values.kecamatan}${values.address_detail.trim() ? ` — ${values.address_detail.trim()}` : ""}`
                    : "Belum diisi"}
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 px-4 py-3 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="font-medium text-batu">Titik Koordinat</dt>
                <dd className="font-mono text-xs font-semibold text-aspal sm:text-right sm:text-sm">
                  {coordinates
                    ? formatCoordinates(coordinates.latitude, coordinates.longitude)
                    : "Belum ditandai"}
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 px-4 py-3 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="font-medium text-batu">Bukti Foto</dt>
                <dd className="font-semibold text-aspal">
                  {photoFile ? photoFile.name : "Tidak dilampirkan"}
                </dd>
              </div>
            </dl>

            <label className="flex cursor-pointer items-start gap-3 rounded-[10px] border border-garis bg-kertas p-3.5 text-sm transition-colors hover:bg-permukaan/60">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-border-input accent-hijau-rambu"
              />
              <span className="leading-relaxed text-aspal">{COPY.reportForm.confirmCheckbox}</span>
            </label>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-batu">
                Kolom bertanda <span className="font-semibold text-merah-rambu">*</span> wajib
                diisi.
              </p>
              <Button
                type="submit"
                variant="primary"
                size="lg"
                isLoading={isSubmitting}
                loadingText={COPY.reportForm.submittingButton}
                className="w-full sm:w-auto"
              >
                <ClipboardCheck size={18} strokeWidth={2} aria-hidden="true" />
                <span>{COPY.reportForm.submitButton}</span>
              </Button>
            </div>
          </FormSection>
        </form>

        {/* Helpful Sticky Sidebar on Desktop */}
        <aside className="space-y-4 lg:sticky lg:top-24">
          <div className="surface-card space-y-4 p-5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] bg-hijau-muda text-hijau-rambu">
                <Info size={16} strokeWidth={2} aria-hidden="true" />
              </span>
              <h2 className="text-sm font-bold text-aspal">Tips Laporan yang Baik</h2>
            </div>
            <ul className="space-y-3 text-sm text-batu">
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  size={16}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-emerald-600"
                />
                <span>Tuliskan lokasi sejelas mungkin, sertakan nama jalan atau patokan.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  size={16}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-emerald-600"
                />
                <span>Pastikan kecamatan sesuai dengan lokasi fasilitas di Bandar Lampung.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck
                  size={16}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-emerald-600"
                />
                <span>Jangan sertakan data pribadi, wajah warga, atau plat nomor pada foto.</span>
              </li>
            </ul>
          </div>

          <div className="rounded-[12px] border border-kuning-border bg-kuning-muda/70 p-4 text-xs leading-relaxed text-amber-950">
            <p className="font-bold text-amber-900">Catatan Prototipe</p>
            <p className="mt-1">
              Setelah laporan dikirim, Anda akan mendapatkan kode pelacakan unik yang hanya
              ditampilkan satu kali. Pastikan menyimpannya dengan aman.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
