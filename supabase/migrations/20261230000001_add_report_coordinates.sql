-- LaporKota Migration: Add optional latitude/longitude coordinates for exact report pinpoint location

ALTER TABLE public.reports
  ADD COLUMN IF NOT EXISTS latitude double precision CHECK (latitude IS NULL OR (latitude BETWEEN -90 AND 90)),
  ADD COLUMN IF NOT EXISTS longitude double precision CHECK (longitude IS NULL OR (longitude BETWEEN -180 AND 180));

CREATE INDEX IF NOT EXISTS idx_reports_coordinates
  ON public.reports (latitude, longitude)
  WHERE latitude IS NOT NULL AND longitude IS NOT NULL;

CREATE OR REPLACE FUNCTION public.create_report_with_history(
  p_tracking_code_hash text,
  p_title text,
  p_category public.report_category,
  p_description text,
  p_kecamatan text,
  p_kelurahan text,
  p_address_detail text,
  p_incident_date date,
  p_photo_path text,
  p_latitude double precision DEFAULT NULL,
  p_longitude double precision DEFAULT NULL
)
RETURNS public.reports
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_report public.reports;
BEGIN
  IF p_incident_date IS NOT NULL AND p_incident_date > current_date THEN
    RAISE EXCEPTION 'Tanggal kejadian tidak boleh di masa depan';
  END IF;

  IF (p_latitude IS NULL) <> (p_longitude IS NULL) THEN
    RAISE EXCEPTION 'Koordinat latitude dan longitude harus diisi berpasangan';
  END IF;

  INSERT INTO public.reports (
    tracking_code_hash,
    title,
    category,
    description,
    kecamatan,
    kelurahan,
    address_detail,
    latitude,
    longitude,
    incident_date,
    photo_path,
    status
  )
  VALUES (
    p_tracking_code_hash,
    trim(p_title),
    p_category,
    trim(p_description),
    trim(p_kecamatan),
    NULLIF(trim(coalesce(p_kelurahan, '')), ''),
    trim(p_address_detail),
    p_latitude,
    p_longitude,
    p_incident_date,
    NULLIF(trim(coalesce(p_photo_path, '')), ''),
    'MENUNGGU'
  )
  RETURNING * INTO v_report;

  INSERT INTO public.status_history (
    report_id,
    from_status,
    to_status,
    note,
    changed_by,
    changed_at
  )
  VALUES (
    v_report.id,
    NULL,
    'MENUNGGU',
    'Laporan diterima oleh sistem dan menunggu peninjauan admin.',
    NULL,
    v_report.created_at
  );

  RETURN v_report;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.create_report_with_history(
  text, text, public.report_category, text, text, text, text, date, text, double precision, double precision
) FROM anon, authenticated;
