import { createClient } from '@/lib/supabase/server'

export interface PromoValidationResult {
  valid: boolean
  error?: string
  promo?: {
    code: string
    description?: string
    discountType: string
    discountValue: number
  }
}

export async function validatePromoCode(code: string): Promise<PromoValidationResult> {
  const supabase = await createClient()

  const { data: promo, error } = await supabase
    .from('promo_codes')
    .select('*')
    .eq('code', code.toUpperCase())
    .eq('is_active', true)
    .single()

  if (error || !promo) {
    return { valid: false, error: 'Invalid promo code' }
  }

  const now = new Date()
  if (promo.valid_from && now < new Date(promo.valid_from)) {
    return { valid: false, error: 'This promo code is not yet active' }
  }
  if (promo.valid_until && now > new Date(promo.valid_until)) {
    return { valid: false, error: 'This promo code has expired' }
  }
  if (promo.max_uses && promo.current_uses >= promo.max_uses) {
    return { valid: false, error: 'This promo code has reached its usage limit' }
  }

  return {
    valid: true,
    promo: {
      code: promo.code,
      description: promo.description,
      discountType: promo.discount_type,
      discountValue: promo.discount_value,
    },
  }
}

export async function incrementPromoUsage(code: string): Promise<void> {
  const supabase = await createClient()

  const { data: promo, error: fetchError } = await supabase
    .from('promo_codes')
    .select('id, current_uses')
    .eq('code', code.toUpperCase())
    .single()

  if (fetchError || !promo) return

  await supabase
    .from('promo_codes')
    .update({ current_uses: (promo.current_uses ?? 0) + 1 })
    .eq('id', promo.id)
}
