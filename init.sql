-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "LivestockCategory" AS ENUM ('PIG', 'RABBIT', 'CHICKEN');

-- CreateEnum
CREATE TYPE "ListingStatus" AS ENUM ('AVAILABLE', 'LIMITED', 'PRE_ORDER');

-- CreateEnum
CREATE TYPE "InquiryCategory" AS ENUM ('PIG', 'RABBIT', 'CHICKEN', 'MULTIPLE');

-- CreateEnum
CREATE TYPE "BuyerType" AS ENUM ('INDIVIDUAL', 'RETAILER', 'WHOLESALER', 'RESTAURANT_PROCESSOR');

-- CreateEnum
CREATE TYPE "InquiryStatus" AS ENUM ('NEW', 'CONTACTED', 'QUOTED', 'CLOSED');

-- CreateTable
CREATE TABLE "LivestockListing" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "category" "LivestockCategory" NOT NULL,
    "description" TEXT NOT NULL,
    "unitType" TEXT NOT NULL,
    "priceEstimate" INTEGER,
    "availableQty" INTEGER NOT NULL DEFAULT 0,
    "status" "ListingStatus" NOT NULL DEFAULT 'AVAILABLE',
    "imageUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LivestockListing_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TradeInquiry" (
    "id" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "email" TEXT,
    "buyerType" "BuyerType" NOT NULL,
    "category" "InquiryCategory" NOT NULL,
    "quantity" TEXT NOT NULL,
    "targetDate" TIMESTAMP(3),
    "notes" TEXT,
    "status" "InquiryStatus" NOT NULL DEFAULT 'NEW',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TradeInquiry_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "LivestockListing_category_status_idx" ON "LivestockListing"("category", "status");

-- CreateIndex
CREATE INDEX "TradeInquiry_status_createdAt_idx" ON "TradeInquiry"("status", "createdAt");

