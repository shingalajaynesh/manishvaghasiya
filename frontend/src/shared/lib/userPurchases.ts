import { API_URL } from './api'

export interface StoredPurchase {
  orderId: string
  paymentId: string
  bookId: string
  downloadToken?: string
  downloadUrl?: string
  buyerEmail?: string
  purchasedAt: string
}

const GUEST_STORAGE_KEY = 'mv_guest_purchased_books'
const GLOBAL_PURCHASE_KEY = 'mv_ebook_purchased'
const TOKENS_STORAGE_KEY = 'mv_download_tokens'

export function getUserPurchasedBooks(userId?: string): string[] {
  const booksSet = new Set<string>()

  // 1. Check guest local storage (instant access without login)
  try {
    const guestRaw = localStorage.getItem(GUEST_STORAGE_KEY)
    if (guestRaw) {
      const parsed = JSON.parse(guestRaw)
      if (Array.isArray(parsed)) {
        parsed.forEach((b) => booksSet.add(b))
      }
    }
  } catch (err) {
    console.error('Failed to parse guest purchased books:', err)
  }

  // 2. Check global purchase key
  try {
    const globalRaw = localStorage.getItem(GLOBAL_PURCHASE_KEY)
    if (globalRaw) {
      const parsedGlobal = JSON.parse(globalRaw)
      if (parsedGlobal?.bookId) {
        if (parsedGlobal.bookId === 'combo-bundle') {
          booksSet.add('jivan-jitvu-che')
          booksSet.add('man-haryu-to-badhu-haryu')
          booksSet.add('combo-bundle')
        } else {
          booksSet.add(parsedGlobal.bookId)
        }
      }
    }
  } catch (err) {
    console.error('Failed to parse global purchased books:', err)
  }

  // 3. Check user-specific storage if logged in
  if (userId) {
    try {
      const raw = localStorage.getItem(`purchased_books_${userId}`)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) {
          parsed.forEach((b) => booksSet.add(b))
        }
      }
    } catch (err) {
      console.error('Failed to parse user purchased books:', err)
    }
  }

  return Array.from(booksSet)
}

export function isBookOwned(userId: string | undefined, bookId: string): boolean {
  const owned = getUserPurchasedBooks(userId)
  if (owned.includes('combo-bundle')) return true
  if (owned.includes(bookId)) return true
  if (owned.includes('jivan-jitvu-che') && owned.includes('man-haryu-to-badhu-haryu')) return true
  return false
}

export function getDownloadToken(bookId: string): string | null {
  try {
    const tokensRaw = localStorage.getItem(TOKENS_STORAGE_KEY)
    if (tokensRaw) {
      const tokens = JSON.parse(tokensRaw)
      return tokens[bookId] || tokens['combo-bundle'] || null
    }
  } catch {
    // Ignore error
  }
  return null
}

export function recordSuccessfulPurchase({
  bookId,
  orderId,
  paymentId,
  downloadToken,
  downloadUrl,
  buyerEmail,
  userId,
}: {
  bookId: string
  orderId: string
  paymentId: string
  downloadToken?: string
  downloadUrl?: string
  buyerEmail?: string
  userId?: string
}): string[] {
  try {
    const currentOwned = getUserPurchasedBooks(userId)
    const newItems =
      bookId === 'combo-bundle'
        ? ['jivan-jitvu-che', 'man-haryu-to-badhu-haryu', 'combo-bundle']
        : [bookId]

    const updated = Array.from(new Set([...currentOwned, ...newItems]))

    // Save to guest storage
    localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(updated))

    // Save to user storage if logged in
    if (userId) {
      localStorage.setItem(`purchased_books_${userId}`, JSON.stringify(updated))
    }

    // Save latest purchase info
    const purchaseInfo: StoredPurchase = {
      orderId,
      paymentId,
      bookId,
      downloadToken,
      downloadUrl,
      buyerEmail,
      purchasedAt: new Date().toISOString(),
    }
    localStorage.setItem(GLOBAL_PURCHASE_KEY, JSON.stringify(purchaseInfo))

    // Store download token for authorized inline reading or download
    if (downloadToken) {
      try {
        const tokensRaw = localStorage.getItem(TOKENS_STORAGE_KEY)
        const tokens = tokensRaw ? JSON.parse(tokensRaw) : {}
        tokens[bookId] = downloadToken
        if (bookId === 'combo-bundle') {
          tokens['jivan-jitvu-che'] = downloadToken
          tokens['man-haryu-to-badhu-haryu'] = downloadToken
        }
        localStorage.setItem(TOKENS_STORAGE_KEY, JSON.stringify(tokens))
      } catch (tokErr) {
        console.error('Failed to save download token:', tokErr)
      }
    }

    window.dispatchEvent(new Event('purchases_updated'))
    return updated
  } catch (err) {
    console.error('Failed to save purchase details:', err)
    return []
  }
}

export function addPurchasedBook(userId: string | undefined, bookId: string): string[] {
  return recordSuccessfulPurchase({
    bookId,
    orderId: 'ORDER_RESTORED',
    paymentId: 'PAYMENT_RESTORED',
    userId,
  })
}

export async function syncUserPurchasesFromBackend(userId?: string, userEmail?: string): Promise<string[]> {
  if (!userEmail) return getUserPurchasedBooks(userId)
  try {
    const res = await fetch(`${API_URL}/api/payment/my-purchased-books?email=${encodeURIComponent(userEmail.trim())}`)
    if (res.ok) {
      const data = await res.json()
      if (Array.isArray(data?.purchasedBooks) && data.purchasedBooks.length > 0) {
        data.purchasedBooks.forEach((bId: string) => {
          recordSuccessfulPurchase({
            bookId: bId,
            orderId: 'RESTORED_BY_EMAIL',
            paymentId: 'RESTORED',
            downloadToken: data.downloadToken,
            buyerEmail: userEmail,
            userId,
          })
        })
      }
    }
  } catch (err) {
    console.error('Failed to sync purchases from backend:', err)
  }
  return getUserPurchasedBooks(userId)
}
