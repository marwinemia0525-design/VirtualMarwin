/** Case study screenshots: the original plus 640w and 1280w variants (q78) made next to each file. */
const urls = import.meta.glob("/src/assets/case-studies/*/*.webp", { eager: true, import: "default" }) as Record<string, string>;

/** Natural pixel size of each original, so every <img> carries width and height (no layout shift). */
const SIZES: Record<string, [number, number]> = {
  "ecommerce-reconciliation/01-reconciliation-detail-sheet": [1424, 732],
  "ecommerce-reconciliation/02-summary-kpi-sheet": [1390, 725],
  "ecommerce-reconciliation/03-n8n-canvas": [1502, 744],
  "healthcare-front-desk/01-website-chat-widget": [1920, 1080],
  "healthcare-front-desk/02-ai-receptionist-agent-workflow": [1920, 1080],
  "healthcare-front-desk/03-ghl-intake-form": [1920, 1080],
  "healthcare-front-desk/04-speed-to-lead-pipeline": [1920, 1080],
  "healthcare-front-desk/05-appointment-booked-handler": [1920, 1080],
  "healthcare-front-desk/06-manual-lead-sync-ghl-workflow": [1920, 1080],
  "healthcare-front-desk/07-manual-lead-sync-n8n-workflow": [1920, 1080],
  "healthcare-front-desk/08-ghl-calendar-setup": [1920, 1080],
  "healthcare-front-desk/09-ghl-contacts-captured": [1920, 1080],
  "healthcare-front-desk/10-ghl-custom-fields-schema": [1920, 1080],
  "healthcare-front-desk/11-ghl-opportunities-pipeline": [1920, 1080],
  "healthcare-front-desk/12-ghl-workflows-overview": [1920, 1080],
  "healthcare-front-desk/13-customer-booked-appointment-trigger": [1920, 1080],
  "healthcare-front-desk/14-form-webhook-trigger": [1920, 1080],
  "healthcare-front-desk/15-n8n-project-workflows-list": [1920, 1080],
  "healthcare-front-desk/16-supabase-leads-table": [1920, 1080],
  "healthcare-front-desk/17-slack-high-urgency-alerts": [1920, 1080],
  "invoice-payment-reconciliation/01-n8n-canvas": [1530, 817],
  "invoice-payment-reconciliation/02-reconciliation-log-sheet": [1442, 819],};

export type Shot = { src: string; srcSet: string; full: string; width: number; height: number };

/** shot("healthcare-front-desk/01-website-chat-widget") */
export function shot(name: string): Shot {
  const url = (suffix: string) => {
    const u = urls[`/src/assets/case-studies/${name}${suffix}.webp`];
    if (!u) throw new Error(`Missing case study image: ${name}${suffix}`);
    return u;
  };
  const [width, height] = SIZES[name];
  const full = url("");
  return {
    src: url("-640w"),
    srcSet: `${url("-640w")} 640w, ${url("-1280w")} 1280w, ${full} ${width}w`,
    full,
    width,
    height,
  };
}
