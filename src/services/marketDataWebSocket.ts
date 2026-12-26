export type SubscriptionHandler = (data: any) => void;

/**
 * Robust WebSocket client for market data streaming.
 * Includes exponential backoff, jitter, and automatic reconnection.
 */
export class MarketDataWebSocket {
  private ws: WebSocket | null = null;
  private url: string;
  private reconnectAttempts: number = 0;
  private maxReconnectAttempts: number = 10;
  private baseDelay: number = 1000; // 1 second
  private maxDelay: number = 30000; // 30 seconds
  private isConnecting: boolean = false;
  private isIntentionallyClosed: boolean = false;
  private reconnectTimeout: ReturnType<typeof setTimeout> | null = null;
  private onMessageCallback: SubscriptionHandler | null = null;

  constructor(url: string = 'wss://stream.binance.com:9443/ws') {
    this.url = url;
  }

  public connect(): void {
    if (this.isConnecting || (this.ws && this.ws.readyState === WebSocket.OPEN)) return;

    this.isConnecting = true;
    this.isIntentionallyClosed = false;

    console.log(`[MarketDataWebSocket] Connecting to ${this.url}...`);
    this.ws = new WebSocket(this.url);

    this.ws.onopen = this.onOpen.bind(this);
    this.ws.onmessage = this.onMessage.bind(this);
    this.ws.onclose = this.onClose.bind(this);
    this.ws.onerror = this.onError.bind(this);
  }

  private onOpen(): void {
    console.log('[MarketDataWebSocket] Connection established successfully.');
    this.isConnecting = false;
    this.reconnectAttempts = 0; // Reset backoff
    if (this.reconnectTimeout) {
      clearTimeout(this.reconnectTimeout);
      this.reconnectTimeout = null;
    }
  }

  private onMessage(event: MessageEvent): void {
    if (this.onMessageCallback) {
      try {
        const data = JSON.parse(event.data);
        this.onMessageCallback(data);
      } catch (e) {
        console.error('[MarketDataWebSocket] Error parsing message', e);
      }
    }
  }

  private onClose(event: CloseEvent): void {
    this.isConnecting = false;
    this.ws = null;
    console.log(`[MarketDataWebSocket] Connection closed. Code: ${event.code}, Reason: ${event.reason}`);
    
    if (!this.isIntentionallyClosed) {
      this.handleReconnect();
    }
  }

  private onError(error: Event): void {
    console.error('[MarketDataWebSocket] Connection error:', error);
    // onClose will typically be called after onError, so we handle reconnect there.
  }

  private handleReconnect(): void {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      console.error('[MarketDataWebSocket] Max reconnection attempts reached. Giving up.');
      return;
    }

    // Exponential backoff with full jitter to avoid thundering herd
    const delay = Math.min(
      this.maxDelay,
      this.baseDelay * Math.pow(2, this.reconnectAttempts)
    );
    const jitterDelay = delay * (0.5 + Math.random() * 0.5);

    this.reconnectAttempts++;
    console.log(`[MarketDataWebSocket] Scheduling reconnect attempt ${this.reconnectAttempts} in ${Math.round(jitterDelay)}ms...`);

    if (this.reconnectTimeout) clearTimeout(this.reconnectTimeout);
    
    this.reconnectTimeout = setTimeout(() => {
      this.connect();
    }, jitterDelay);
  }

  public subscribe(symbol: string, callback: SubscriptionHandler): void {
    this.onMessageCallback = callback;
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({
        method: "SUBSCRIBE",
        params: [`${symbol.toLowerCase()}@ticker`],
        id: 1
      }));
    } else {
      this.connect();
    }
  }

  public disconnect(): void {
    this.isIntentionallyClosed = true;
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    if (this.reconnectTimeout) {
      clearTimeout(this.reconnectTimeout);
      this.reconnectTimeout = null;
    }
  }
}
