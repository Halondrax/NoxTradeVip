import { fetchMarketData, UnlistedSymbolError } from '../../src/services/marketData.ts'

const jsonResponse = (body: unknown, status = 200) =>
  Response.json(body, {
    status,
    headers: {
      'Cache-Control': 'no-store',
    },
  })

export default async (request: Request) => {
  const url = new URL(request.url)
  const symbol = url.searchParams.get('symbol')?.trim()
  const interval = url.searchParams.get('interval')?.trim() || '5min'

  if (!symbol) {
    return jsonResponse(
      { status: 'error', error: 'Missing symbol parameter' },
      400,
    )
  }

  try {
    const marketResponse = await fetchMarketData(symbol, interval)
    const values = marketResponse.values
      .map((candle) => ({
        datetime: candle.datetime,
        open: candle.open.toString(),
        high: candle.high.toString(),
        low: candle.low.toString(),
        close: candle.close.toString(),
      }))
      .reverse()

    return jsonResponse({
      status: 'success',
      values,
      source: marketResponse.source,
      isRealTime: marketResponse.isRealTime,
      quote: marketResponse.quote,
    })
  } catch (error) {
    if (error instanceof UnlistedSymbolError) {
      return jsonResponse({ status: 'error', error: error.message }, 404)
    }

    console.error('Market data request failed', error)

    return jsonResponse(
      {
        status: 'error',
        error: 'Failed to fetch market data',
      },
      502,
    )
  }
}

export const config = {
  path: '/api/market-data',
  method: 'GET',
}
