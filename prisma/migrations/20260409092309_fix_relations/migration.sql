-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Review" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT,
    "gameId" TEXT,
    "story" INTEGER NOT NULL,
    "design" INTEGER NOT NULL,
    "visuals" INTEGER NOT NULL,
    "music" INTEGER NOT NULL,
    "gameplay" INTEGER NOT NULL,
    "overall" INTEGER NOT NULL,
    "content" TEXT NOT NULL,
    "tags" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Review_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Review_gameId_fkey" FOREIGN KEY ("gameId") REFERENCES "Game" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Review" ("content", "createdAt", "design", "gameId", "gameplay", "id", "music", "overall", "story", "tags", "userId", "visuals") SELECT "content", "createdAt", "design", "gameId", "gameplay", "id", "music", "overall", "story", "tags", "userId", "visuals" FROM "Review";
DROP TABLE "Review";
ALTER TABLE "new_Review" RENAME TO "Review";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
