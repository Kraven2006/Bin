/*
  Warnings:

  - You are about to drop the column `rating` on the `Review` table. All the data in the column will be lost.
  - Added the required column `design` to the `Review` table without a default value. This is not possible if the table is not empty.
  - Added the required column `gameplay` to the `Review` table without a default value. This is not possible if the table is not empty.
  - Added the required column `music` to the `Review` table without a default value. This is not possible if the table is not empty.
  - Added the required column `overall` to the `Review` table without a default value. This is not possible if the table is not empty.
  - Added the required column `story` to the `Review` table without a default value. This is not possible if the table is not empty.
  - Added the required column `visuals` to the `Review` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Review" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "gameId" TEXT NOT NULL,
    "story" INTEGER NOT NULL,
    "design" INTEGER NOT NULL,
    "visuals" INTEGER NOT NULL,
    "music" INTEGER NOT NULL,
    "gameplay" INTEGER NOT NULL,
    "overall" INTEGER NOT NULL,
    "content" TEXT NOT NULL,
    "tags" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Review_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Review_gameId_fkey" FOREIGN KEY ("gameId") REFERENCES "Game" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Review" ("content", "gameId", "id", "tags", "userId") SELECT "content", "gameId", "id", "tags", "userId" FROM "Review";
DROP TABLE "Review";
ALTER TABLE "new_Review" RENAME TO "Review";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
