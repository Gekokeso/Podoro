export const today = () => new Date().toLocaleDateString('en-CA');

export const getDomain = (url) => new URL(url).hostname.replace(/^www\./, '');

export const matches = (host, ruleDomain) =>
  host === ruleDomain || host.endsWith('.' + ruleDomain);

export const usageKey = (date, domain) => `${date}|${domain}`;

export const shouldBlock = (rule, usage, date) =>
  Boolean(
    rule.enabled &&
      (rule.mode === 'block' ||
        (usage[usageKey(date, rule.domain)] || 0) >= rule.dailyLimitMinutes * 60)
  );
