const base = 'http://127.0.0.1:3100';

async function tryRegister(email) {
  // 1. GET / to get csrf cookie and meta token
  const getRes = await fetch(base + '/');
  const getHtml = await getRes.text();
  const setCookie = getRes.headers.get('set-cookie') || '';
  const csrfMatch = getHtml.match(/<meta name="csrf-token" content="([^"]*)"/);
  const csrfToken = csrfMatch ? csrfMatch[1] : '';

  // Extract cookies
  const cookies = setCookie.split(',').map(s => s.split(';')[0]).join('; ');

  // 2. POST /register with csrf_token and cookie
  const form = new URLSearchParams({
    csrf_token: csrfToken,
    email,
    name: 'Test Learner',
    password: 'supersecretpassword123'
  });

  const res = await fetch(base + '/register', {
    method: 'POST',
    headers: {
      'content-type': 'application/x-www-form-urlencoded',
      'cookie': cookies
    },
    body: form.toString(),
    redirect: 'manual'
  });

  const text = await res.text();
  const errMatch = text.match(/flash flash-err">([^<]+)/);
  console.log(email, '-> status:', res.status, 'result:', errMatch ? errMatch[1] : (res.status === 303 ? 'SUCCESS: 303 Redirect to ' + res.headers.get('location') : text.slice(0, 100)));
}

console.log('Testing email legitimacy on Sandbox (port 3100):');
await tryRegister('user@gmaill.com');
await tryRegister('user@mailinator.com');
await tryRegister('user@definitely-fake-domain-9283719823719.org');
await tryRegister('realstudent+' + Date.now() + '@example.com');
