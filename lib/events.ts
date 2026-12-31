import { PersonaScores, BehavioralSignals } from './persona';
import {
  gtagPageview,
  gtagCTAClick,
  gtagScrollDepth,
  gtagFormStart,
  gtagFormSubmit,
  gtagPhoneClick,
  gtagEvent,
} from './gtag';

export type EventType =
  | 'page_view'
  | 'scroll_depth'
  | 'cta_click'
  | 'ai_message'
  | 'form_start'
  | 'form_submit'
  | 'booking_confirm'
  | 'exit_intent'
  | 'video_play'
  | 'download'
  | 'phone_click'
  | 'email_click';

export interface EventData {
  event_type: EventType;
  session_id: string;
  event_data: Record<string, any>;
  persona_snapshot?: {
    persona_type: string;
    confidence_scores: PersonaScores;
    behavioral_signals: BehavioralSignals;
  };
}

export class EventDispatcher {
  private sessionId: string;
  /** Accept the legacy optional argument without enabling external transmission. */
  constructor(sessionId: string, _webhookUrl?: string) {
    this.sessionId = sessionId;
  }

  async dispatch(
    eventType: EventType,
    eventData: Record<string, any>,
    personaSnapshot?: any
  ): Promise<void> {
    // Booking outcomes are recorded by the first-party booking/CRM workflow.
    // Never emit patient-linked or free-text intake analytics through this generic event path.
    if (eventType === 'booking_confirm' || eventType === 'ai_message') return;

    const event: EventData = {
      event_type: eventType,
      session_id: this.sessionId,
      event_data: {
        ...eventData,
        timestamp: new Date().toISOString(),
        url: typeof window !== 'undefined' ? window.location.href : '',
        user_agent:
          typeof navigator !== 'undefined' ? navigator.userAgent : '',
      },
      persona_snapshot: personaSnapshot,
    };

    // public.events does not allow anon inserts (migration 20260127091906).
    // The rate-limited /api/events route writes the row with the service role.
    // First-party API only; the former optional external webhook is on hold.
    await this.sendToAPI(event);
  }

  private async sendToAPI(event: EventData): Promise<void> {
    try {
      if (typeof window === 'undefined') return;

      await fetch('/api/events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(event),
      });
    } catch (error) {
      console.error('Event API send failed:', error);
    }
  }

  async trackPageView(path: string, title?: string): Promise<void> {
    // Forward to GA4
    gtagPageview(path, title || document.title);

    await this.dispatch('page_view', {
      path,
      title: title || document.title,
      referrer: document.referrer,
    });
  }

  async trackCTAClick(
    ctaId: string,
    ctaText: string,
    destination?: string
  ): Promise<void> {
    // Forward to GA4
    gtagCTAClick(ctaId, ctaText, destination);

    // Track phone clicks as a separate GA4 conversion event
    if (destination?.startsWith('tel:')) {
      gtagPhoneClick(destination.replace('tel:', ''), ctaId);
    }

    await this.dispatch('cta_click', {
      cta_id: ctaId,
      cta_text: ctaText,
      destination,
    });
  }

  async trackScrollDepth(page: string, depth: number): Promise<void> {
    // Forward to GA4 (only at 25%, 50%, 75%, 100% milestones to avoid noise)
    const percentage = Math.round((depth / document.documentElement.scrollHeight) * 100);
    if ([25, 50, 75, 100].includes(percentage)) {
      gtagScrollDepth(page, percentage);
    }

    await this.dispatch('scroll_depth', {
      page,
      depth,
      max_depth: document.documentElement.scrollHeight,
    });
  }

  async trackAIMessage(
    messageType: 'user' | 'assistant',
    content: string,
    intent?: string
  ): Promise<void> {
    await this.dispatch('ai_message', {
      message_type: messageType,
      content,
      intent,
    });
  }

  async trackFormStart(formId: string, formType: string): Promise<void> {
    // Forward to GA4
    gtagFormStart(formId, formType);

    await this.dispatch('form_start', {
      form_id: formId,
      form_type: formType,
    });
  }

  async trackFormSubmit(
    formId: string,
    formType: string,
    success: boolean
  ): Promise<void> {
    // Forward to GA4 — this is a KEY conversion event
    gtagFormSubmit(formId, formType, success);

    await this.dispatch('form_submit', {
      form_id: formId,
      form_type: formType,
      success,
    });
  }

  async trackBookingConfirmation(): Promise<void> {
    // No client analytics/advertising event. The booking API persists the request
    // directly to the clinic's CRM; staff verifies actual booking and attendance.
  }

  async trackExitIntent(): Promise<void> {
    // Forward to GA4
    gtagEvent('exit_intent', {
      event_category: 'engagement',
      time_on_site: Math.round(performance.now() / 1000),
    });

    await this.dispatch('exit_intent', {
      time_on_site: performance.now() / 1000,
    });
  }
}

export function initializeEventTracking(sessionId: string): EventDispatcher {
  return new EventDispatcher(sessionId);
}
