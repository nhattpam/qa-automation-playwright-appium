import http from 'k6/http';
import { check, group, sleep } from 'k6';

// QuickPizza is Grafana's public demo app, built for practising k6. Do not point this at systems
// you are not allowed to load test.
const BASE_URL = __ENV.BASE_URL || 'https://quickpizza.grafana.com';
const TOKEN = __ENV.TOKEN || 'abcdef0123456789'; // public demo token from the Grafana k6 docs
const TEST_TYPE = __ENV.TEST_TYPE || 'smoke';

const PROFILES = {
  smoke: [{ duration: '30s', target: 1 }],
  load: [
    { duration: '30s', target: 20 }, // ramp up
    { duration: '1m', target: 20 }, // steady load
    { duration: '30s', target: 0 }, // ramp down
  ],
};
if (!PROFILES[TEST_TYPE]) throw new Error(`TEST_TYPE must be one of: ${Object.keys(PROFILES).join(', ')}`);

export const options = {
  stages: PROFILES[TEST_TYPE],
  thresholds: {
    http_req_failed: ['rate<0.01'],
    'http_req_duration{name:home}': ['p(95)<1000'],
    'http_req_duration{name:recommend}': ['p(95)<1500'],
    checks: ['rate>0.99'],
  },
};

// Business rules sent with every recommendation request; the checks below verify the API honours them.
const RULES = {
  maxCaloriesPerSlice: 1000,
  mustBeVegetarian: true,
  excludedIngredients: ['Mozzarella', 'Extra cheese'],
  excludedTools: ['Knife'],
  maxNumberOfToppings: 5,
  minNumberOfToppings: 2,
};
const JSON_HEADERS = { 'Content-Type': 'application/json' };

export default function () {
  group('home page', () => {
    const res = http.get(`${BASE_URL}/`, { tags: { name: 'home' } });
    check(res, { 'home: status 200': (r) => r.status === 200 });
  });

  group('pizza recommendation', () => {
    const res = http.post(`${BASE_URL}/api/pizza`, JSON.stringify(RULES), {
      headers: { ...JSON_HEADERS, Authorization: `token ${TOKEN}` },
      tags: { name: 'recommend' },
    });
    const pizza = res.status === 200 ? res.json('pizza') : null;
    const ingredients = pizza ? pizza.ingredients.map((i) => i.name) : [];
    check(res, {
      'recommend: status 200': (r) => r.status === 200,
      'recommend: returns a named pizza': () => Boolean(pizza && pizza.name),
      'rule: every ingredient is vegetarian': () => Boolean(pizza) && pizza.ingredients.every((i) => i.vegetarian),
      'rule: excluded ingredients are absent': () =>
        Boolean(pizza) && RULES.excludedIngredients.every((name) => !ingredients.includes(name)),
      'rule: excluded tool is not used': () => Boolean(pizza) && !RULES.excludedTools.includes(pizza.tool),
    });
  });

  group('authentication', () => {
    // 401 is the expected answer here, so it must not count towards http_req_failed.
    const res = http.post(`${BASE_URL}/api/pizza`, JSON.stringify(RULES), {
      headers: JSON_HEADERS,
      tags: { name: 'no_token' },
      responseCallback: http.expectedStatuses(401),
    });
    check(res, { 'no token: status 401': (r) => r.status === 401 });
  });

  sleep(1);
}
