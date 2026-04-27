import { NextRequest, NextResponse } from 'next/server'
import { validatePromoCode } from '@/lib/promo'

export async function POST(request: NextRequest) {
  try {
    const { code } = await request.json()

    if (!code) {
      return NextResponse.json(
        { valid: false, error: 'Promo code required' },
        { status: 400 }
      )
    }

    const result = await validatePromoCode(code)

    if (!result.valid) {
      return NextResponse.json({
        valid: false,
        error: result.error,
      })
    }

    return NextResponse.json({
      valid: true,
      code: result.promo!.code,
      description: result.promo!.description,
      discountType: result.promo!.discountType,
      discountValue: result.promo!.discountValue,
    })
  } catch (error) {
    console.error('Promo validation error:', error)
    return NextResponse.json(
      { valid: false, error: 'Failed to validate promo code' },
      { status: 500 }
    )
  }
}
