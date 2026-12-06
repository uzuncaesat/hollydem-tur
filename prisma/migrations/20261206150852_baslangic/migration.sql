-- CreateTable
CREATE TABLE "Tur" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "baslik" TEXT NOT NULL,
    "kategori" TEXT NOT NULL,
    "konum" TEXT NOT NULL,
    "sure" TEXT NOT NULL,
    "baslangic" DATE NOT NULL,
    "bitis" DATE,
    "fiyat" INTEGER NOT NULL,
    "paraBirimi" TEXT NOT NULL DEFAULT 'TRY',
    "kontenjan" INTEGER,
    "kalkisYeri" TEXT,
    "kalkisSaati" TEXT,
    "kapakFoto" TEXT,
    "galeri" TEXT[],
    "ozet" TEXT NOT NULL,
    "aciklama" TEXT NOT NULL,
    "dahil" TEXT[],
    "haric" TEXT[],
    "program" JSONB NOT NULL,
    "yayinda" BOOLEAN NOT NULL DEFAULT true,
    "oneCikan" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Tur_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Yonetici" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "ad" TEXT NOT NULL,
    "sifreHash" TEXT NOT NULL,
    "basarisizDeneme" INTEGER NOT NULL DEFAULT 0,
    "kilitliKadar" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Yonetici_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Tur_slug_key" ON "Tur"("slug");

-- CreateIndex
CREATE INDEX "Tur_yayinda_baslangic_idx" ON "Tur"("yayinda", "baslangic");

-- CreateIndex
CREATE UNIQUE INDEX "Yonetici_email_key" ON "Yonetici"("email");
